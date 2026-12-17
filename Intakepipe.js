/* =========================================================
   INTAKE
   ========================================================= */
function renderIntakeTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            intakeType: "",
            sourceDepth: "",

            protections: {

                barScreens: false,
                mesh: false,
                fence: false,
                gate: false,
                lighting: false,
                floatingBaffles: false,
                oilGrease: false
            },

            suctionPipes: [],
            attachments: []
        };


    const basicTitle =
        document.createElement("div");

    basicTitle.className =
        "technical-subtitle";

    basicTitle.textContent =
        "بيانات المأخذ";

    container.appendChild(basicTitle);


    const formGrid =
        document.createElement("div");

    formGrid.className =
        "technical-form-grid";


    const typeField = document.createElement("div");
      typeField.className = "technical-field";
      
    const typeLabel = document.createElement("label");
       typeLabel.textContent = "نوع المأخذ";
      
    const typeInput = document.createElement("select");
      
    const intakeOptions = [
          "شاطئ",
          "ماسورة ممتدة",
          "عائم",
          "مغمور"
      ];
      
     const defaultOption = document.createElement("option");
      
      defaultOption.value = "";
      defaultOption.textContent = "ٍSelect";
      
      typeInput.appendChild(defaultOption);
      
      intakeOptions.forEach(option => {
      
          const optionElement = document.createElement("option");
      
          optionElement.value = option;
          optionElement.textContent = option;
          typeInput.appendChild(optionElement);
      });
      
      typeInput.value = data.intakeType || "";
      
      typeField.appendChild(typeLabel);
      typeField.appendChild(typeInput);
      
      formGrid.appendChild(typeField);


    const depthField =
        document.createElement("div");

    depthField.className =
        "technical-field";

    const depthLabel = document.createElement("label");
    depthLabel.textContent = "عمق المصدر عند نقطة السحب (م)";
    const depthInput = document.createElement("input");
   
    depthInput.type = "number";
    depthInput.min = "0";
    depthInput.step = "any";
    depthInput.value = data.sourceDepth || "";

    depthField.appendChild(depthLabel);
    depthField.appendChild(depthInput);

    formGrid.appendChild(depthField);

    container.appendChild(formGrid);


    const protectionTitle =
        document.createElement("div");

    protectionTitle.className =
        "technical-subtitle";

    protectionTitle.textContent =
        "وسائل الحماية";

    container.appendChild(protectionTitle);


    const protectionGrid =
        document.createElement("div");

    protectionGrid.className =
        "technical-checkbox-grid";


    const protections = [

        {
            key: "barScreens",
            label: "مصافى ذات قضبان"
        },

        {
            key: "mesh",
            label: "شبك"
        },

        {
            key: "fence",
            label: "سور"
        },

        {
            key: "gate",
            label: "بوابة"
        },

        {
            key: "lighting",
            label: "انارة"
        },

        {
            key: "floatingBaffles",
            label: "صاولات عائمة"
        },

        {
            key: "oilGrease",
            label: "مانعات وماصات زيوت وشحوم"
        }
    ];


    protections.forEach(
        protection => {

            const label =
                document.createElement("label");

            label.className =
                "technical-checkbox";

            const checkbox =
                document.createElement("input");

            checkbox.type =
                "checkbox";

            checkbox.dataset.key =
                protection.key;

            checkbox.checked =
                Boolean(
                    data.protections &&
                    data.protections[
                        protection.key
                    ]
                );

            const span =
                document.createElement("span");

            span.textContent =
                protection.label;

            label.appendChild(checkbox);
            label.appendChild(span);

            protectionGrid.appendChild(label);
        }
    );

    container.appendChild(protectionGrid);


    const pipesTitle =
        document.createElement("div");

    pipesTitle.className =
        "technical-subtitle";

    pipesTitle.textContent =
        "مواسير السحب";

    container.appendChild(pipesTitle);


    const tableSection =
        document.createElement("div");

    tableSection.className =
        "technical-table-section";


    const tableWrapper =
        document.createElement("div");

    tableWrapper.className =
        "technical-table-wrapper";


    const table =
        document.createElement("table");

    table.className =
        "technical-table";


    table.innerHTML = `

        <thead>

            <tr>

                <th>عدد مواسير السحب</th>
                <th>نوع الماسورة</th>
                <th>الأساسى</th>
                <th>الاحتياطى</th>
                <th>القطر (بوصة)</th>
                <th>حذف</th>

            </tr>

        </thead>

        <tbody></tbody>

    `;


    const tbody =
        table.querySelector("tbody");


    const pipes =
        Array.isArray(data.suctionPipes)
            ? data.suctionPipes
            : [];


    if (pipes.length > 0) {

        pipes.forEach(pipe => {

            addSuctionPipeRow(
                tbody,
                pipe
            );
        });

    } else {

        addSuctionPipeRow(tbody);
    }

    /*
     * زر إضافة صف لمواسير السحب.
     */
    const addActions =
        document.createElement("div");

    addActions.className =
        "technical-add-row-actions";

    const addButton =
        document.createElement("button");

    addButton.type =
        "button";

    addButton.className =
        "technical-add-row-button";

    addButton.textContent =
        "+ إضافة صف";

    addButton.addEventListener(
        "click",
        function () {

            addSuctionPipeRow(tbody);
        }
    );

    addActions.appendChild(addButton);


    tableWrapper.appendChild(table);

    tableSection.appendChild(tableWrapper);
    tableSection.appendChild(addActions);

    container.appendChild(tableSection);


    const getAttachments =
        createTechnicalAttachments(
            container,
            "المأخذ",
            data.attachments
        );

    container._getAttachments =
        getAttachments;


    createTechnicalSaveButton(
        container,
        "المأخذ"
    );
}


/* =========================================================
   SUCTION PIPE ROW
   ========================================================= */

function addSuctionPipeRow(
    tbody,
    savedPipe = null
) {

    const row =
        document.createElement("tr");


    const values = [

        savedPipe?.count ?? "",
        savedPipe?.type ?? "",
        savedPipe?.basicCount ?? "",
        savedPipe?.spareCount ?? "",
        savedPipe?.diameter ?? ""
    ];


    const types = [

        "number",
        "text",
        "number",
        "number",
        "number"
    ];


    values.forEach(
        (value, index) => {

            const cell =
                document.createElement("td");

            const input =
                document.createElement("input");

            input.type =
                types[index];

            input.value =
                value;

            if (
                types[index] === "number"
            ) {

                input.min =
                    "0";

                input.step =
                    "any";
            }

            cell.appendChild(input);

            row.appendChild(cell);
        }
    );


    const deleteCell =
        document.createElement("td");

    const deleteButton =
        document.createElement("button");

    deleteButton.type =
        "button";

    deleteButton.className =
        "technical-delete-row";

    deleteButton.textContent =
        "🗑";

    deleteButton.addEventListener(
        "click",
        function () {

            row.remove();
        }
    );

    deleteCell.appendChild(
        deleteButton
    );

    row.appendChild(deleteCell);

    tbody.appendChild(row);
}


/* =========================================================
   COLLECT SUCTION PIPES
   ========================================================= */

function collectSuctionPipes(
    card = null
) {

    const targetCard =
        card ||
        document.querySelector(
            '.technical-component-card[data-component="المأخذ"]'
        );

    if (!targetCard) {
        return [];
    }

    const result = [];

    const rows =
        targetCard.querySelectorAll(
            ".technical-table tbody tr"
        );


    rows.forEach(row => {

        const inputs =
            row.querySelectorAll("input");

        if (inputs.length < 5) {
            return;
        }

        const allEmpty =
            Array.from(inputs)
                .slice(0, 5)
                .every(input =>
                    String(
                        input.value ?? ""
                    ).trim() === ""
                );

        if (allEmpty) {
            return;
        }

        result.push({

            count:
                inputs[0].value === ""
                    ? ""
                    : Number(
                        inputs[0].value
                    ),

            type:
                inputs[1].value.trim(),

            basicCount:
                inputs[2].value === ""
                    ? ""
                    : Number(
                        inputs[2].value
                    ),

            spareCount:
                inputs[3].value === ""
                    ? ""
                    : Number(
                        inputs[3].value
                    ),

            diameter:
                inputs[4].value === ""
                    ? ""
                    : Number(
                        inputs[4].value
                    )
        });
    });

    return result;
}
/* =========================================================
   PROTECTION KEY
   ========================================================= */

function getProtectionKey(label) {

    const map = {
        "مصافى ذات قضبان":
            "barScreens",
        "شبك":
            "mesh",
        "سور":
            "fence",
        "بوابة":
            "gate",
        "انارة":
            "lighting",
        "صاولات عائمة":
            "floatingBaffles",
        "مانعات وماصات زيوت وشحوم":
            "oilGrease"
    };

    return map[String(label || "").trim()] || "";
}











