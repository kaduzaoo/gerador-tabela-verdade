document.addEventListener('DOMContentLoaded', () => {
    const numVariablesSelect = document.getElementById('numVariables');
    const generateTableButton = document.getElementById('generateTable');
    const truthTableContainer = document.getElementById('truthTableContainer');
    const customInput1Select = document.getElementById('customInput1');
    const customInput2Select = document.getElementById('customInput2');
    const customGateSelect = document.getElementById('customGate');
    const addCustomColumnButton = document.getElementById('addCustomColumn');

    let currentTruthTableData = [];
    let currentVariables = [];
    let currentGates = [];

    // Event listener for generating the main truth table
    generateTableButton.addEventListener('click', () => {
        const numVariables = parseInt(numVariablesSelect.value);
        const selectedGates = getSelectedGates();
        
        if (selectedGates.length === 0) {
            alert('Por favor, selecione pelo menos uma porta lógica!');
            return;
        }
        
        generateTruthTable(numVariables, selectedGates);
        updateCustomInputOptions(numVariables, selectedGates);
    });

    // Event listener for adding a custom column
    addCustomColumnButton.addEventListener('click', () => {
        const customGate = customGateSelect.value;
        const input1 = customInput1Select.value;
        const input2 = customInput2Select.value;

        if (!input1) {
            alert('Por favor, selecione a primeira entrada para o cálculo personalizado.');
            return;
        }

        addCustomColumn(customGate, input1, input2);
    });

    function getSelectedGates() {
        const checkboxes = document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked');
        return Array.from(checkboxes).map(checkbox => checkbox.value);
    }

    function generateTruthTable(numVars, gates) {
        currentVariables = ['A', 'B', 'C', 'D', 'E'].slice(0, numVars);
        currentGates = gates;
        const numRows = Math.pow(2, numVars);
        currentTruthTableData = [];

        // Generate all possible combinations and initial gate outputs
        for (let i = 0; i < numRows; i++) {
            const row = {};
            const values = [];
            
            // Generate binary representation for each variable
            for (let j = numVars - 1; j >= 0; j--) {
                const value = (i >> j) & 1;
                values.push(value);
                row[currentVariables[numVars - 1 - j]] = value; // Store variable values
            }
            
            // Calculate output for each selected gate
            currentGates.forEach(gate => {
                row[gate] = applyLogic(gate, values);
            });
            currentTruthTableData.push(row);
        }
        renderTruthTable();
    }

    function renderTruthTable() {
        let tableHTML = `<h2>Tabela Verdade (${currentVariables.length} variáveis)</h2>`;
        tableHTML += '<table>';
        
        // Headers
        tableHTML += '<tr>';
        currentVariables.forEach(variable => {
            tableHTML += `<th>${variable}</th>`;
        });
        currentGates.forEach(gate => {
            tableHTML += `<th>${gate}</th>`;
        });
        // Add custom column headers if any
        Object.keys(currentTruthTableData[0] || {}).forEach(key => {
            if (!currentVariables.includes(key) && !currentGates.includes(key)) {
                tableHTML += `<th>${key}</th>`;
            }
        });
        tableHTML += '</tr>';
        
        // Rows
        currentTruthTableData.forEach(row => {
            tableHTML += '<tr>';
            currentVariables.forEach(variable => {
                tableHTML += `<td>${row[variable]}</td>`;
            });
            currentGates.forEach(gate => {
                tableHTML += `<td>${row[gate]}</td>`;
            });
            // Add custom column values
            Object.keys(row).forEach(key => {
                if (!currentVariables.includes(key) && !currentGates.includes(key)) {
                    tableHTML += `<td>${row[key]}</td>`;
                }
            });
            tableHTML += '</tr>';
        });
        
        tableHTML += '</table>';
        
        // Add legend
        tableHTML += '<div class="legend">';
        tableHTML += '<h3>Legenda das Portas Lógicas:</h3>';
        tableHTML += '<ul>';
        currentGates.forEach(gate => {
            tableHTML += `<li><strong>${gate}</strong>: ${getGateDescription(gate)}</li>`;
        });
        tableHTML += '</ul>';
        tableHTML += '</div>';
        
        truthTableContainer.innerHTML = tableHTML;
    }

    function updateCustomInputOptions(numVars, gates) {
        const availableInputs = [...currentVariables, ...currentGates];
        
        customInput1Select.innerHTML = '<option value="">Selecione...</option>';
        customInput2Select.innerHTML = '<option value="">Selecione...</option>';

        availableInputs.forEach(input => {
            const option1 = document.createElement('option');
            option1.value = input;
            option1.textContent = input;
            customInput1Select.appendChild(option1);

            const option2 = document.createElement('option');
            option2.value = input;
            option2.textContent = input;
            customInput2Select.appendChild(option2);
        });
    }

    function addCustomColumn(gate, input1, input2) {
        const newColumnName = `${gate}(${input1}${input2 ? ',' + input2 : ''})`;

        if (currentTruthTableData.length === 0) {
            alert('Por favor, gere a tabela verdade principal primeiro.');
            return;
        }

        // Check if column already exists
        if (Object.keys(currentTruthTableData[0]).includes(newColumnName)) {
            alert(`A coluna '${newColumnName}' já existe.`);
            return;
        }

        currentTruthTableData.forEach(row => {
            const val1 = row[input1];
            const val2 = input2 ? row[input2] : undefined;
            
            let result;
            if (input2) {
                result = applyLogic(gate, [val1, val2]);
            } else {
                // For single input gates like NOT (though NOT is not in the list, good to handle)
                result = applyLogic(gate, [val1]);
            }
            row[newColumnName] = result;
        });
        renderTruthTable();
    }

    function applyLogic(gate, values) {
        // Ensure values are treated as numbers
        const numericValues = values.map(v => parseInt(v));

        switch (gate) {
            case 'AND':
                return numericValues.every(v => v === 1) ? 1 : 0;
            case 'OR':
                return numericValues.some(v => v === 1) ? 1 : 0;
            case 'NOR':
                return numericValues.some(v => v === 1) ? 0 : 1;
            case 'XOR':
                // XOR for multiple inputs: odd number of 1s results in 1
                return numericValues.filter(v => v === 1).length % 2 === 1 ? 1 : 0;
            case 'NXOR':
                // NXOR for multiple inputs: even number of 1s results in 1
                return numericValues.filter(v => v === 1).length % 2 === 0 ? 1 : 0;
            case 'NAND':
                return numericValues.every(v => v === 1) ? 0 : 1;
            default:
                return 0;
        }
    }

    function getGateDescription(gate) {
        const descriptions = {
            'AND': 'Retorna 1 apenas quando todas as entradas são 1',
            'OR': 'Retorna 1 quando pelo menos uma entrada é 1',
            'NOR': 'Retorna 1 apenas quando todas as entradas são 0',
            'XOR': 'Retorna 1 quando há um número ímpar de entradas 1',
            'NXOR': 'Retorna 1 quando há um número par de entradas 1',
            'NAND': 'Retorna 0 apenas quando todas as entradas são 1'
        };
        return descriptions[gate] || '';
    }
});

