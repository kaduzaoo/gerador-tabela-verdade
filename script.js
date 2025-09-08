document.addEventListener("DOMContentLoaded", () => {
    const numVariablesSelect = document.getElementById("numVariables");
    const generateTableButton = document.getElementById("generateTable");
    const truthTableContainer = document.getElementById("truthTableContainer");

    // Elementos para Cálculo de Expressão Lógica Personalizada
    const expressionInput = document.getElementById("expressionInput");
    const expressionColumnNameInput = document.getElementById("expressionColumnName");
    const addExpressionColumnButton = document.getElementById("addExpressionColumn");

    // Elementos para Cálculo Personalizado (Portas Lógicas Individuais)
    const customInput1Select = document.getElementById("customInput1");
    const customInput2Select = document.getElementById("customInput2");
    const customGateSelect = document.getElementById("customGate");
    const addCustomColumnButton = document.getElementById("addCustomColumn");

    let currentTruthTableData = [];
    let currentVariables = [];
    let currentGates = [];

    generateTableButton.addEventListener("click", () => {
        const numVariables = parseInt(numVariablesSelect.value);
        const selectedGates = getSelectedGates();
        
        generateTruthTable(numVariables, selectedGates);
        updateCustomInputOptions(numVariables, selectedGates); // Atualiza opções para o cálculo personalizado
    });

    addExpressionColumnButton.addEventListener("click", () => {
        const expression = expressionInput.value.trim();
        const columnName = expressionColumnNameInput.value.trim();

        if (!expression || !columnName) {
            alert("Por favor, insira a expressão lógica e o nome da coluna.");
            return;
        }

        if (currentTruthTableData.length === 0) {
            alert("Por favor, gere a tabela verdade principal primeiro.");
            return;
        }

        addCustomExpressionColumn(expression, columnName);
    });

    addCustomColumnButton.addEventListener("click", () => {
        const customGate = customGateSelect.value;
        const input1 = customInput1Select.value;
        const input2 = customInput2Select.value;

        if (!input1) {
            alert("Por favor, selecione a primeira entrada para o cálculo personalizado.");
            return;
        }

        addCustomColumn(customGate, input1, input2);
    });

    function getSelectedGates() {
        const checkboxes = document.querySelectorAll(".checkbox-group input[type=\"checkbox\"]:checked");
        return Array.from(checkboxes).map(checkbox => checkbox.value);
    }

    function generateTruthTable(numVars, gates) {
        currentVariables = ["A", "B", "C", "D", "E"].slice(0, numVars);
        currentGates = gates;
        const numRows = Math.pow(2, numVars);
        currentTruthTableData = [];

        for (let i = 0; i < numRows; i++) {
            const row = {};
            const values = [];
            
            for (let j = numVars - 1; j >= 0; j--) {
                const value = (i >> j) & 1;
                values.push(value);
                row[currentVariables[numVars - 1 - j]] = value;
            }
            
            currentGates.forEach(gate => {
                row[gate] = applyLogic(gate, values);
            });
            currentTruthTableData.push(row);
        }
        renderTruthTable();
    }

    function renderTruthTable() {
        let tableHTML = `<h2>Tabela Verdade (${currentVariables.length} variáveis)</h2>`;
        tableHTML += "<table>";
        
        tableHTML += "<tr>";
        currentVariables.forEach(variable => {
            tableHTML += `<th>${variable}</th>`;
        });
        currentGates.forEach(gate => {
            tableHTML += `<th>${gate}</th>`;
        });
        Object.keys(currentTruthTableData[0] || {}).forEach(key => {
            if (!currentVariables.includes(key) && !currentGates.includes(key)) {
                tableHTML += `<th>${key}</th>`;
            }
        });
        tableHTML += "</tr>";
        
        currentTruthTableData.forEach(row => {
            tableHTML += "<tr>";
            currentVariables.forEach(variable => {
                tableHTML += `<td>${row[variable]}</td>`;
            });
            currentGates.forEach(gate => {
                tableHTML += `<td>${row[gate]}</td>`;
            });
            Object.keys(row).forEach(key => {
                if (!currentVariables.includes(key) && !currentGates.includes(key)) {
                    tableHTML += `<td>${row[key]}</td>`;
                }
            });
            tableHTML += "</tr>";
        });
        
        tableHTML += "</table>";
        
        tableHTML += "<div class=\"legend\">";
        tableHTML += "<h3>Legenda das Portas Lógicas:</h3>";
        tableHTML += "<ul>";
        currentGates.forEach(gate => {
            tableHTML += `<li><strong>${gate}</strong>: ${getGateDescription(gate)}</li>`;
        });
        tableHTML += "</ul>";
        tableHTML += "</div>";
        
        truthTableContainer.innerHTML = tableHTML;
    }

    function updateCustomInputOptions(numVars, gates) {
        const availableInputs = [...currentVariables, ...currentGates];
        
        customInput1Select.innerHTML = "<option value=\"\">Selecione...</option>";
        customInput2Select.innerHTML = "<option value=\"\">Selecione...</option>";

        availableInputs.forEach(input => {
            const option1 = document.createElement("option");
            option1.value = input;
            option1.textContent = input;
            customInput1Select.appendChild(option1);

            const option2 = document.createElement("option");
            option2.value = input;
            option2.textContent = input;
            customInput2Select.appendChild(option2);
        });
    }

    function addCustomColumn(gate, input1, input2) {
        const newColumnName = `${gate}(${input1}${input2 ? "," + input2 : ""})`;

        if (currentTruthTableData.length === 0) {
            alert("Por favor, gere a tabela verdade principal primeiro.");
            return;
        }

        if (Object.keys(currentTruthTableData[0]).includes(newColumnName)) {
            alert(`A coluna \'${newColumnName}\' já existe.`);
            return;
        }

        currentTruthTableData.forEach(row => {
            const val1 = row[input1];
            const val2 = input2 ? row[input2] : undefined;
            
            let result;
            if (input2) {
                result = applyLogic(gate, [val1, val2]);
            } else {
                result = applyLogic(gate, [val1]);
            }
            row[newColumnName] = result;
        });
        renderTruthTable();
    }

    function applyLogic(gate, values) {
        const numericValues = values.map(v => parseInt(v));

        switch (gate) {
            case "AND":
                return numericValues.every(v => v === 1) ? 1 : 0;
            case "OR":
                return numericValues.some(v => v === 1) ? 1 : 0;
            case "NOR":
                return numericValues.some(v => v === 1) ? 0 : 1;
            case "XOR":
                return numericValues.filter(v => v === 1).length % 2 === 1 ? 1 : 0;
            case "NXOR":
                return numericValues.filter(v => v === 1).length % 2 === 0 ? 1 : 0;
            case "NAND":
                return numericValues.every(v => v === 1) ? 0 : 1;
            default:
                return 0;
        }
    }

    function getGateDescription(gate) {
        const descriptions = {
            "AND": "Retorna 1 apenas quando todas as entradas são 1",
            "OR": "Retorna 1 quando pelo menos uma entrada é 1",
            "NOR": "Retorna 1 apenas quando todas as entradas são 0",
            "XOR": "Retorna 1 quando há um número ímpar de entradas 1",
            "NXOR": "Retorna 1 quando há um número par de entradas 1",
            "NAND": "Retorna 0 apenas quando todas as entradas são 1"
        };
        return descriptions[gate] || "";
    }

    // --- Expressão Lógica Personalizada --- //

    const operators = {
        ".": { precedence: 3, associativity: "left", func: (a, b) => a && b }, // AND
        "+": { precedence: 2, associativity: "left", func: (a, b) => a || b }, // OR
        "!": { precedence: 4, associativity: "right", func: (a) => !a }, // NOT
    };

    function tokenize(expression) {
        const tokens = [];
        let i = 0;
        while (i < expression.length) {
            let char = expression[i];
            if (char === " " || char === "\t") {
                i++;
                continue;
            }
            if (char === "(" || char === ")") {
                tokens.push(char);
                i++;
            } else if (char === "." || char === "+" || char === "!") { // Adicionado para reconhecer os operadores
                tokens.push(char);
                i++;
            } else if (/[A-E]/.test(char)) {
                tokens.push(char);
                i++;
            } else {
                throw new Error(`Caractere inválido na expressão: ${char}`);
            }
        }
        return tokens;
    }

    function shuntingYard(tokens) {
        const outputQueue = [];
        const operatorStack = [];

        for (const token of tokens) {
            if (/[A-E]/.test(token)) { // Variável
                outputQueue.push(token);
            } else if (token === "(") {
                operatorStack.push(token);
            } else if (token === ")") {
                while (operatorStack.length > 0 && operatorStack[operatorStack.length - 1] !== "(") {
                    outputQueue.push(operatorStack.pop());
                }
                if (operatorStack.length === 0) {
                    throw new Error("Parênteses desbalanceados.");
                }
                operatorStack.pop(); // Pop the left parenthesis
            } else if (operators[token]) { // Operador
                while (
                    operatorStack.length > 0 &&
                    operatorStack[operatorStack.length - 1] !== "(" &&
                    (
                        operators[operatorStack[operatorStack.length - 1]].precedence > operators[token].precedence ||
                        (operators[operatorStack[operatorStack.length - 1]].precedence === operators[token].precedence && operators[token].associativity === "left")
                    )
                ) {
                    outputQueue.push(operatorStack.pop());
                }
                operatorStack.push(token);
            } else {
                throw new Error(`Token desconhecido: ${token}`);
            }
        }

        while (operatorStack.length > 0) {
            const op = operatorStack.pop();
            if (op === "(" || op === ")") {
                throw new Error("Parênteses desbalanceados.");
            }
            outputQueue.push(op);
        }
        return outputQueue;
    }

    function evaluateRPN(rpn, rowData) {
        const stack = [];
        for (const token of rpn) {
            if (/[A-E]/.test(token)) { // Variável
                stack.push(rowData[token]);
            } else if (operators[token]) { // Operador
                const operator = operators[token];
                if (operator.func.length === 2) { // Binary operator
                    const b = stack.pop();
                    const a = stack.pop();
                    stack.push(operator.func(a, b));
                } else if (operator.func.length === 1) { // Unary operator (NOT)
                    const a = stack.pop();
                    stack.push(operator.func(a));
                }
            }
        }
        return stack.pop() ? 1 : 0; // Convert boolean result to 0 or 1
    }

    function addCustomExpressionColumn(expression, columnName) {
        try {
            const tokens = tokenize(expression);
            const rpn = shuntingYard(tokens);

            if (Object.keys(currentTruthTableData[0]).includes(columnName)) {
                alert(`A coluna \'${columnName}\' já existe.`);
                return;
            }

            currentTruthTableData.forEach(row => {
                row[columnName] = evaluateRPN(rpn, row);
            });
            renderTruthTable();
        } catch (error) {
            alert(`Erro na expressão: ${error.message}`);
        }
    }
});

