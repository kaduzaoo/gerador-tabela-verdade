document.addEventListener('DOMContentLoaded', () => {
    const numVariablesSelect = document.getElementById('numVariables');
    const generateTableButton = document.getElementById('generateTable');
    const truthTableContainer = document.getElementById('truthTableContainer');

    generateTableButton.addEventListener('click', () => {
        const numVariables = parseInt(numVariablesSelect.value);
        const selectedGates = getSelectedGates();
        
        if (selectedGates.length === 0) {
            alert('Por favor, selecione pelo menos uma porta lógica!');
            return;
        }
        
        generateTruthTable(numVariables, selectedGates);
    });

    function getSelectedGates() {
        const checkboxes = document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked');
        return Array.from(checkboxes).map(checkbox => checkbox.value);
    }

    function generateTruthTable(numVars, gates) {
        const variables = ['A', 'B', 'C', 'D', 'E'].slice(0, numVars);
        const numRows = Math.pow(2, numVars);
        
        let tableHTML = `<h2>Tabela Verdade (${numVars} variáveis)</h2>`;
        tableHTML += '<table>';
        
        // Headers
        tableHTML += '<tr>';
        variables.forEach(variable => {
            tableHTML += `<th>${variable}</th>`;
        });
        gates.forEach(gate => {
            tableHTML += `<th>${gate}</th>`;
        });
        tableHTML += '</tr>';
        
        // Generate all possible combinations
        for (let i = 0; i < numRows; i++) {
            tableHTML += '<tr>';
            const values = [];
            
            // Generate binary representation for each variable
            for (let j = numVars - 1; j >= 0; j--) {
                const value = (i >> j) & 1;
                values.push(value);
                tableHTML += `<td>${value}</td>`;
            }
            
            // Calculate output for each selected gate
            gates.forEach(gate => {
                const output = applyLogic(gate, values);
                tableHTML += `<td>${output}</td>`;
            });
            
            tableHTML += '</tr>';
        }
        
        tableHTML += '</table>';
        
        // Add legend
        tableHTML += '<div class="legend">';
        tableHTML += '<h3>Legenda das Portas Lógicas:</h3>';
        tableHTML += '<ul>';
        gates.forEach(gate => {
            tableHTML += `<li><strong>${gate}</strong>: ${getGateDescription(gate)}</li>`;
        });
        tableHTML += '</ul>';
        tableHTML += '</div>';
        
        truthTableContainer.innerHTML = tableHTML;
    }

    function applyLogic(gate, values) {
        switch (gate) {
            case 'AND':
                return values.every(v => v === 1) ? 1 : 0;
            case 'OR':
                return values.some(v => v === 1) ? 1 : 0;
            case 'NOR':
                return values.some(v => v === 1) ? 0 : 1;
            case 'XOR':
                return values.reduce((acc, val) => acc ^ val, 0);
            case 'NXOR':
                return values.reduce((acc, val) => acc ^ val, 0) === 0 ? 1 : 0;
            case 'NAND':
                return values.every(v => v === 1) ? 0 : 1;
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

