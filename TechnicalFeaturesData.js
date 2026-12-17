/* =========================================================
   TECHNICAL FEATURES - FINAL VERSION
   ========================================================= */              
/* =========================================================
   GLOBAL DATA
   ========================================================= */
const technicalFeaturesData =
    window.technicalFeaturesData = window.technicalFeaturesData || {};
/* =========================================================
   COMPONENT DEFINITIONS
   ========================================================= */
const technicalComponentDefinitions = {
    "المأخذ": {
        title: "المأخذ",
        render: renderIntakeTechnicalFeatures
    },

    "بيارة العكرة": {
        title: "بيارة العكرة",
        render: renderRawWaterSumpTechnicalFeatures
    },

    "بئر التوزيع": {
        title: "بئر التوزيع",
        render: renderDistributionWellTechnicalFeatures
    },

    "عنبر طلمبات العكرة": {
        title: "عنبر طلمبات العكرة",
        render: renderRawWaterPumpRoomTechnicalFeatures
    },

    "عنبر الطلمبات العكرة": {
        title: "عنبر طلمبات العكرة",
        render: renderRawWaterPumpRoomTechnicalFeatures
    },

    "عنبر طلمبات المرشحة": {
        title: "عنبر طلمبات المرشحة",
        render: renderFilteredWaterPumpRoomTechnicalFeatures
    },

    "عنبر الطلمبات المرشحة": {
        title: "عنبر طلمبات المرشحة",
        render: renderFilteredWaterPumpRoomTechnicalFeatures
    },

    "عنبر طلمبات المياه العكرة والمرشحة": {
        title: "عنبر طلمبات المياه العكرة والمرشحة",
        render: renderRawAndFilteredPumpRoomTechnicalFeatures
    },

    "عنبر الطلمبات العكرة والمرشحة": {
        title: "عنبر طلمبات المياه العكرة والمرشحة",
        render: renderRawAndFilteredPumpRoomTechnicalFeatures
    },

    "منظومة الكلور": {
        title: "منظومة الكلور",
        render: renderChlorineRoomTechnicalFeatures
    },

    "عنبر الكلور": {
        title: "عنبر الكلور",
        render: renderChlorineRoomTechnicalFeatures
    },

    "منظومة الشبة": {
        title: "منظومة الشبة",
        render: renderAlumTechnicalFeatures
    },

    "المروقات": {
        title: "المروقات",
        render: renderClarifiersTechnicalFeatures
    },

    "احواض الترسيب": {
        title: "أحواض الترسيب",
        render: renderSedimentationBasinsTechnicalFeatures
    },

    "أحواض الترسيب": {
        title: "أحواض الترسيب",
        render: renderSedimentationBasinsTechnicalFeatures
    },

    "منظومة التعامل مع تسريب الكلور": {
        title: "منظومة التعامل مع تسريب الكلور",
        render: renderChlorineLeakTechnicalFeatures
    },

    "منظومة الروبة": {
        title: "منظومة الروبة",
        render: renderSludgeTechnicalFeatures
    },

    "المرشحات": {
        title: "المرشحات",
        render: renderFiltersTechnicalFeatures
    },

    "منظومة CEB": {
        title: "منظومة CEB",
        render: renderCEBTechnicalFeatures
    },

    "منظومة CIP": {
        title: "منظومة CIP",
        render: renderCIPTechnicalFeatures
    },

    "الخزانات": {
        title: "الخزانات",
        render: renderTanksTechnicalFeatures
    },

    "اجهزة القياس والتصرف": {
        title: "أجهزة القياس والتصرف",
        render: renderFlowMetersTechnicalFeatures
    },

    "أجهزة القياس والتصرف": {
        title: "أجهزة القياس والتصرف",
        render: renderFlowMetersTechnicalFeatures
    },

    "عنبر المحول الكهربائى": {
        title: "عنبر المحول الكهربائى",
        render: renderTransformerRoomTechnicalFeatures
    },

    "عنبر المولد الكهربائى": {
        title: "عنبر المولد الكهربائى",
        render: renderGeneratorRoomTechnicalFeatures
    }
};
/* =========================================================
   COMPONENT ALIASES
   ========================================================= */
const technicalComponentAliases = {

    "عنبر الطلمبات العكرة" :"عنبر طلمبات العكرة",
    "عنبر الطلمبات المرشحة" :"عنبر طلمبات المرشحة",
    "عنبر الطلمبات العكرة والمرشحة" :"عنبر طلمبات المياه العكرة والمرشحة",
    "منظومة الكلور" :"عنبر الكلور",
    "احواض الترسيب" :"أحواض الترسيب",
    "اجهزة القياس والتصرف" :"أجهزة القياس والتصرف"
};
/* =========================================================
   GET CANONICAL COMPONENT NAME
   ========================================================= */
function getCanonicalTechnicalComponent(component) {
    return technicalComponentAliases[component] ||
        component;
}
/* =========================================================
   ULTRAFILTRATION CHECK
   ========================================================= */
function isUltrafiltrationSystem() {
    const typeElement = document.getElementById("type");
    if (!typeElement) {
        return false;
    }
    const type = String(typeElement.value || "");
    const types = type.split("+").map(value => value.trim()).filter(Boolean);
    return types.includes("ترشيح فائق");
}
/* =========================================================
   UPDATE TECHNICAL FEATURES
   ========================================================= */
function updateTechnicalFeatures() {

    const container = document.getElementById("technicalFeaturesComponents");
    const emptyState = document.getElementById("technicalFeaturesEmpty");
    if (!container) {
        return;
    }
    const selectedComponents = [];
    document.querySelectorAll('#componentsGrid input[type="checkbox"]:checked').forEach(checkbox => {
            const value = String(checkbox.value || "").trim();
            if (value) {
               selectedComponents.push(value);
            }
        });
    container.innerHTML = "";

    if (selectedComponents.length === 0) {
        if (emptyState) {
            emptyState.style.display = "flex";
        }
        return;
    }

    if (emptyState) {
        emptyState.style.display = "none";
    }

    selectedComponents.forEach(component => {
        const definition = technicalComponentDefinitions[component];
        if (!definition) {
            console.warn("No Technical Features definition for:", component);
            return;
        }
        const card = document.createElement("div");

        card.className = "technical-component-card";
        card.style.width = "100%";
        card.style.minWidth = "0";
        card.style.boxSizing = "border-box";
        card.dataset.component = component;
        const header = document.createElement("div");
        header.className = "technical-component-header";

        const title = document.createElement("h4");
        title.className = "technical-component-title";
        title.textContent = definition.title;
        header.appendChild(title);
       
       const body = document.createElement("div");
        body.className = "technical-component-body";
        body.style.width = "100%";
        body.style.minWidth = "0";
        body.style.boxSizing = "border-box";

        const canonicalComponent = getCanonicalTechnicalComponent(component);
        const savedData = technicalFeaturesData[component] || technicalFeaturesData[canonicalComponent] || null;

        definition.render(body, savedData);
        card.appendChild(header);
        card.appendChild(body);
        container.appendChild(card);
    });
}
/* =========================================================
   CREATE TECHNICAL TABLE
   ========================================================= */
function createTechnicalTable(container, options) {

    const section = document.createElement("div");
    section.className = "technical-table-section";
    if (options.title) {
        const title = document.createElement("div");
        title.className = "technical-subtitle";
        title.textContent = options.title;
        section.appendChild(title);
    }

    const wrapper = document.createElement("div");
    wrapper.className = "technical-table-wrapper";

    const table = document.createElement("table");
    table.className = "technical-table";

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    (options.columns || []).forEach(column => {
        const th = document.createElement("th");
        th.textContent = column.label || "";
        headerRow.appendChild(th);
    });

    const deleteTh = document.createElement("th");
    deleteTh.textContent = "حذف";
    headerRow.appendChild(deleteTh);
    thead.appendChild(headerRow);

    const tbody = document.createElement("tbody");
    table.appendChild(thead);
    table.appendChild(tbody);
    wrapper.appendChild(table);
    section.appendChild(wrapper);
    container.appendChild(section);

    const rows = Array.isArray(options.data)? options.data: [];
    if (rows.length > 0) {
        rows.forEach(rowData => {
            addTechnicalTableRow(tbody, options.columns, rowData);
        });
    } else {
        addTechnicalTableRow(tbody, options.columns);
    }

    if (options.addRow !== false) {
        const addActions = document.createElement("div");
        addActions.className = "technical-add-row-actions";

        const addButton = document.createElement("button");
        addButton.type ="button";
        addButton.className = "technical-add-row-button";
        addButton.textContent = "+ إضافة صف";
        addButton.addEventListener("click", function () {
                addTechnicalTableRow(tbody, options.columns
                );
            }
        );
        addActions.appendChild(addButton);
        section.appendChild(addActions);
    }
    return tbody;
}
/* =========================================================
   ADD TABLE ROW
   ========================================================= */
function addTechnicalTableRow(tbody, columns, savedData = {}) {
    const row = document.createElement("tr");
    (columns || []).forEach(column => {
        const cell = document.createElement("td");
        let input;
        /* =================================================
           STATIC
           ================================================= */
        if (column.type === "static") {
            const staticValue = document.createElement("span");
            staticValue.className = "technical-static-value";
            staticValue.textContent = savedData[column.key] ?? column.defaultValue ?? "";
            cell.appendChild(staticValue);
            row.appendChild(cell);
            return;
        }
        /* =================================================
           SELECT
           ================================================= */
        if (column.type === "select") {
            input = document.createElement("select");
            const emptyOption = document.createElement("option");
            emptyOption.value = "";
            emptyOption.textContent = "Select";
            input.appendChild(emptyOption);
            (column.options || []).forEach(option => {

                    const opt = document.createElement("option");
                    if (typeof option === "object" && option !== null) {
                        opt.value = option.value ?? "";
                        opt.textContent = option.label ??
                                          option.value ??
                                          "";
                    } else {
                        opt.value = String(option);
                        opt.textContent =
                            String(option);
                    }
                    input.appendChild(opt);
                });
        }
        /* =================================================
           TEXTAREA
           ================================================= */
        else if (column.type === "textarea") {
            input = document.createElement("textarea");
        }
        /* =================================================
           INPUT
           ================================================= */
        else {
            input = document.createElement("input");
            input.type = column.type || "text";
        }
        /* =================================================
           NUMBER SETTINGS
           ================================================= */
        if (column.type === "number") {
            input.min = column.min ?? "0";
            input.step = column.step ?? "any";
        }
        /* =================================================
           CHECKBOX
           ================================================= */
        if (column.type === "checkbox") {
            input.checked = Boolean(savedData[column.key]);
        } else {
            input.value = savedData[column.key] ?? "";
        }
        input.dataset.key = column.key;
        cell.appendChild(input);
        row.appendChild(cell);
    });
    /* =====================================================
       DELETE
       ===================================================== */
    const deleteCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "technical-delete-row";
    deleteButton.textContent = "🗑";
    deleteButton.addEventListener("click", function () {
            row.remove();
            /** لا نضيف صفًا جديدًا تلقائيًا هنا.
             * عند الحفظ سيتم اعتبار الجدول فارغًا.*/
        }
    );

    deleteCell.appendChild(deleteButton);
    row.appendChild(deleteCell);
    tbody.appendChild(row);
}
/* =========================================================
   CHECK WHETHER A TABLE ROW IS EMPTY
   ========================================================= */
function isTechnicalRowEmpty(row) {

    const inputs = row.querySelectorAll("input[data-key], select[data-key], textarea[data-key]");
    if (!inputs.length) {
        return true;
    }
    return Array.from(inputs).every(input => {
            if (input.type === "checkbox") {
                return !input.checked;
            }

            return String(input.value ?? "").trim() === "";
        });
}
/* =========================================================
   COLLECT GENERIC TABLE
   ========================================================= */

function collectTechnicalTableData(
    card,
    tableIndex = 0
) {

    const tables =
        card.querySelectorAll(
            ".technical-table"
        );

    const table =
        tables[tableIndex];

    if (!table) {
        return [];
    }

    const result = [];

    table
        .querySelectorAll("tbody tr")
        .forEach(row => {

            /*
             * تجاهل الصف الفارغ بالكامل.
             */
            if (isTechnicalRowEmpty(row)) {
                return;
            }

            const rowData = {};

            row
                .querySelectorAll(
                    "input[data-key], select[data-key], textarea[data-key]"
                )
                .forEach(input => {

                    const key =
                        input.dataset.key;

                    if (!key) {
                        return;
                    }

                    if (
                        input.type === "checkbox"
                    ) {

                        rowData[key] =
                            input.checked;

                    } else if (
                        input.type === "number"
                    ) {

                        rowData[key] =
                            input.value === ""
                                ? ""
                                : Number(
                                    input.value
                                );

                    } else {

                        rowData[key] =
                            String(
                                input.value ?? ""
                            ).trim();
                    }
                });

            result.push(rowData);
        });

    return result;
}


/* =========================================================
   SAVE BUTTON
   ========================================================= */

function createTechnicalSaveButton(
    container,
    component
) {

    const actions =
        document.createElement("div");

    actions.className =
        "technical-save-actions";

    const button =
        document.createElement("button");

    button.type =
        "button";

    button.className =
        "technical-save-button";

    button.textContent =
        "حفظ البيانات";

    button.addEventListener(
        "click",
        function () {

            saveTechnicalComponent(
                component
            );
        }
    );

    actions.appendChild(button);

    container.appendChild(actions);
}


/* =========================================================
   ATTACHMENTS
   ========================================================= */

function createTechnicalAttachments(
    container,
    component,
    savedFiles = []
) {

    const section =
        document.createElement("div");

    section.className =
        "technical-attachments";

    const title =
        document.createElement("div");

    title.className =
        "technical-subtitle";

    title.textContent =
        "المرفقات والصور";

    section.appendChild(title);

    const input =
        document.createElement("input");

    input.type =
        "file";

    input.multiple =
        true;

    input.accept =
        "image/*,.pdf,.doc,.docx,.xls,.xlsx";

    input.className =
        "technical-attachment-input";

    const list =
        document.createElement("div");

    list.className =
        "technical-attachments-list";

    section.appendChild(input);
    section.appendChild(list);

    const filesData =
        Array.isArray(savedFiles)
            ? [...savedFiles]
            : [];

    function renderFiles() {

        list.innerHTML = "";

        filesData.forEach(
            (file, index) => {

                const item =
                    document.createElement("div");

                item.className =
                    "technical-attachment-item";

                const name =
                    document.createElement("span");

                name.textContent =
                    file.name || "مرفق";

                const remove =
                    document.createElement("button");

                remove.type =
                    "button";

                remove.textContent =
                    "حذف";

                remove.addEventListener(
                    "click",
                    function () {

                        filesData.splice(
                            index,
                            1
                        );

                        renderFiles();
                    }
                );

                item.appendChild(name);
                item.appendChild(remove);

                list.appendChild(item);
            }
        );
    }

    input.addEventListener(
        "change",
        function () {

            const files =
                Array.from(
                    this.files || []
                );

            files.forEach(file => {

                const reader =
                    new FileReader();

                reader.onload =
                    function (event) {

                        filesData.push({

                            name:
                                file.name,

                            type:
                                file.type,

                            size:
                                file.size,

                            data:
                                event.target.result
                        });

                        renderFiles();
                    };

                reader.onerror =
                    function () {

                        console.error(
                            "Error reading file:",
                            file.name
                        );
                    };

                reader.readAsDataURL(file);
            });

            /*
             * السماح باختيار نفس الملف مرة أخرى.
             */
            this.value = "";
        }
    );

    renderFiles();

    container.appendChild(section);

    return function () {
        return [...filesData];
    };
}


/* =========================================================
   SAVE TECHNICAL COMPONENT
   ========================================================= */

function saveTechnicalComponent(
    component
) {

    const card =
        document.querySelector(
            `.technical-component-card[data-component="${component}"]`
        );

    if (!card) {
        return;
    }


    const canonicalComponent =
        getCanonicalTechnicalComponent(
            component
        );


    /* =====================================================
       المأخذ
       ===================================================== */

    if (component === "المأخذ") {

        const fields = card.querySelectorAll(".technical-form-grid .technical-field input");
        const protections = {};
        card.querySelectorAll(".technical-checkbox input").forEach(checkbox => {

                const key = checkbox.dataset.key;
                if (!key) {
                    return;
                }
                protections[key] = checkbox.checked;
            });


        technicalFeaturesData[canonicalComponent] = {
            intakeType:
                fields[0]
                    ? fields[0].value.trim()
                    : "",

            sourceDepth:
                fields[1]
                    ? fields[1].value
                    : "",

            protections:
                protections,

            suctionPipes:
                collectSuctionPipes(card),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };


        if (
            canonicalComponent !== component
        ) {

            delete technicalFeaturesData[
                component
            ];
        }
        persistTechnicalFeatures();
        alert("تم حفظ بيانات المأخذ.");
        return;
    }
    /* =====================================================
       بيارة العكرة
       ===================================================== */

    if (component === "بيارة العكرة") {
        technicalFeaturesData[canonicalComponent] = {
            rows:collectTechnicalTableData(card, 0),
            attachments:card._getAttachments ? card._getAttachments(): []
        };

        persistTechnicalFeatures();
        alert("تم حفظ بيانات بيارة العكرة.");
        return;
    }
    /* =====================================================
       بئر التوزيع
       ===================================================== */
    if (component === "بئر التوزيع") {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            rows:
                collectTechnicalTableData(
                    card,
                    0
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات بئر التوزيع."
        );

        return;
    }


    /* =====================================================
       PUMP ROOMS
       ===================================================== */

    if (

        component === "عنبر طلمبات العكرة" ||

        component === "عنبر الطلمبات العكرة" ||

        component === "عنبر طلمبات المرشحة" ||

        component === "عنبر الطلمبات المرشحة" ||

        component ===
            "عنبر طلمبات المياه العكرة والمرشحة" ||

        component ===
            "عنبر الطلمبات العكرة والمرشحة"

    ) {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            pumps:
                collectTechnicalTableData(
                    card,
                    0
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        if (
            canonicalComponent !== component
        ) {

            delete technicalFeaturesData[
                component
            ];
        }

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات الطلمبات."
        );

        return;
    }


    /* =====================================================
       CLARIFIERS
       ===================================================== */

    if (component === "المروقات") {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            clarifiers:
                collectTechnicalTableData(
                    card,
                    0
                ),

            rapidMixers:
                collectTechnicalTableData(
                    card,
                    1
                ),

            slowMixers:
                collectTechnicalTableData(
                    card,
                    2
                ),

            bridges:
                collectTechnicalTableData(
                    card,
                    3
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات المروقات."
        );

        return;
    }


    /* =====================================================
       SEDIMENTATION BASINS
       ===================================================== */

    if (
        component === "احواض الترسيب" ||
        component === "أحواض الترسيب"
    ) {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            basins:
                collectTechnicalTableData(
                    card,
                    0
                ),

            bridges:
                collectTechnicalTableData(
                    card,
                    1
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        if (
            canonicalComponent !== component
        ) {

            delete technicalFeaturesData[
                component
            ];
        }

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات أحواض الترسيب."
        );

        return;
    }


    /* =====================================================
       CHLORINE ROOM
       ===================================================== */

    if (
        component === "عنبر الكلور" ||
        component === "منظومة الكلور"
    ) {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            chlorinePumps:
                collectTechnicalTableData(
                    card,
                    0
                ),

            boosters:
                collectTechnicalTableData(
                    card,
                    1
                ),

            cylinderStore:
                collectTechnicalTableData(
                    card,
                    2
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        if (
            canonicalComponent !== component
        ) {

            delete technicalFeaturesData[
                component
            ];
        }

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات عنبر الكلور."
        );

        return;
    }


    /* =====================================================
       CHLORINE LEAK
       ===================================================== */

    if (
        component ===
            "منظومة التعامل مع تسريب الكلور"
    ) {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            system:
                collectTechnicalTableData(
                    card,
                    0
                ),

            pumps:
                collectTechnicalTableData(
                    card,
                    1
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات منظومة التعامل مع تسريب الكلور."
        );

        return;
    }


    /* =====================================================
       SLUDGE
       ===================================================== */

    if (component === "الروبة") {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            sludge:
                collectTechnicalTableData(
                    card,
                    0
                ),

            pumps:
                collectTechnicalTableData(
                    card,
                    1
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات الروبة."
        );

        return;
    }


    /* =====================================================
       FILTERS
       ===================================================== */

    if (component === "المرشحات") {

        const result = {

            filters:
                collectTechnicalTableData(
                    card,
                    0
                ),

            /*
             * عند الترشيح الفائق لا يوجد جدول الوسط.
             */
            media:
                isUltrafiltrationSystem()
                    ? (
                        technicalFeaturesData[
                            "المرشحات"
                        ]?.media || []
                    )
                    : collectTechnicalTableData(
                        card,
                        1
                    ),

            washPumps:
                collectTechnicalTableData(
                    card,
                    isUltrafiltrationSystem()
                        ? 1
                        : 2
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };


        if (
            isUltrafiltrationSystem()
        ) {

            /*
             * Modules هو الجدول الثاني
             * في حالة الترشيح الفائق.
             */
            result.modules =
                collectTechnicalTableData(
                    card,
                    2
                );

        } else {

            /*
             * الاحتفاظ بالبيانات القديمة
             * عند تغيير نوع المحطة.
             */
            const oldData =
                technicalFeaturesData[
                    "المرشحات"
                ];

            result.modules =
                oldData &&
                Array.isArray(
                    oldData.modules
                )
                    ? oldData.modules
                    : [];
        }


        technicalFeaturesData[
            canonicalComponent
        ] = result;


        persistTechnicalFeatures();

        alert(
            isUltrafiltrationSystem()
                ? "تم حفظ بيانات المرشحات والموديولات."
                : "تم حفظ بيانات المرشحات."
        );

        return;
    }


    /* =====================================================
       TANKS
       ===================================================== */

    if (component === "الخزانات") {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            rows:
                collectTechnicalTableData(
                    card,
                    0
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات الخزانات."
        );

        return;
    }


    /* =====================================================
       ELECTRICAL POWER ROOM
       ===================================================== */

    if (
        component === "عنبر المولد الكهربائى" ||
        component === "عنبر المحول الكهربائى"
    ) {

        const rows =
            collectTechnicalTableData(
                card,
                0
            );

        technicalFeaturesData[
            canonicalComponent
        ] = {

            rows: rows,

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات الكهرباء."
        );

        return;
    }


    /* =====================================================
       FLOW METERS
       ===================================================== */

    if (
        component === "اجهزة القياس والتصرف" ||
        component === "أجهزة القياس والتصرف"
    ) {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            rows:
                collectTechnicalTableData(
                    card,
                    0
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        if (
            canonicalComponent !== component
        ) {

            delete technicalFeaturesData[
                component
            ];
        }

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات أجهزة القياس والتصرف."
        );

        return;
    }


    /* =====================================================
       ALUM
       ===================================================== */

    if (component === "منظومة الشبة") {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            alum:
                collectTechnicalTableData(
                    card,
                    0
                ),

            mixers:
                collectTechnicalTableData(
                    card,
                    1
                ),

            pumps:
                collectTechnicalTableData(
                    card,
                    2
                ),

            injectionLines:
                collectTechnicalTableData(
                    card,
                    3
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات الشبة."
        );

        return;
    }


    /* =====================================================
       CEB
       ===================================================== */

    if (component === "منظومة CEB") {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            pumps:
                collectTechnicalTableData(
                    card,
                    0
                ),

            tanks:
                collectTechnicalTableData(
                    card,
                    1
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات منظومة CEB."
        );

        return;
    }


    /* =====================================================
       CIP
       ===================================================== */

    if (component === "منظومة CIP") {

        technicalFeaturesData[
            canonicalComponent
        ] = {

            pumps:
                collectTechnicalTableData(
                    card,
                    0
                ),

            tanks:
                collectTechnicalTableData(
                    card,
                    1
                ),

            cartridgeFilters:
                collectTechnicalTableData(
                    card,
                    2
                ),

            heater:
                collectTechnicalTableData(
                    card,
                    3
                ),

            attachments:
                card._getAttachments
                    ? card._getAttachments()
                    : []
        };

        persistTechnicalFeatures();

        alert(
            "تم حفظ بيانات منظومة CIP."
        );

        return;
    }


    /* =====================================================
       FALLBACK
       ===================================================== */
    technicalFeaturesData[canonicalComponent] = {

        rows:
            collectTechnicalTableData(
                card,
                0
            ),

        attachments:
            card._getAttachments
                ? card._getAttachments()
                : []
    };

    persistTechnicalFeatures();
    alert("Data Saved successfully.");
}
/* =========================================================
   LOCAL STORAGE
   ========================================================= */
function persistTechnicalFeatures() {

    try {

        localStorage.setItem("technicalFeaturesData", JSON.stringify(technicalFeaturesData));
    } catch (error) {
        console.error("Error saving technicalFeaturesData:", error);

        if (error && (error.name === "QuotaExceededError" || error.code === 22)) {
            console.warn(
                "LocalStorage quota exceeded. " + "Large attachments may exceed browser storage limits.");
        }
    }
}
/* =========================================================
   LOAD LOCAL STORAGE
   ========================================================= */

function loadTechnicalFeatures() {

    try {
        const saved = localStorage.getItem("technicalFeaturesData");

        if (!saved) {
            return;
        }

        const parsed = JSON.parse(saved);

        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            Object.assign(technicalFeaturesData, parsed);
        }

    } catch (error) {
        console.error("Error loading technicalFeaturesData:", error);
    }
}

/* =========================================================
   CONNECT COMPONENTS
   ========================================================= */

function connectTechnicalFeaturesToComponents() {

    const grid = document.getElementById("componentsGrid");

    if (!grid) {
        return;
    }

    if (grid.dataset.technicalConnected === "true") {
        return;
    }

    grid.dataset.technicalConnected = "true";

    grid.addEventListener("change", function (event) {
            if (event.target.matches('input[type="checkbox"]')) {
                updateTechnicalFeatures();
            }

            /*تغيير نوع المحطة يغير توصيف المرشحات:*/
            if (event.target.id === "type") {
                updateTechnicalFeatures();
            }
        }
    );
}
/* =========================================================
   CONNECT TYPE FIELD
   ========================================================= */

function connectTechnicalFeaturesToTypeField() {

    const typeElement = document.getElementById("type");

    if (!typeElement) {
        return;
    }

    if (typeElement.dataset.technicalConnected === "true") {
        return;
    }

    typeElement.dataset.technicalConnected = "true";

    typeElement.addEventListener("change", function () {
            updateTechnicalFeatures();
        }
    );
}
/* =========================================================
   AUTO SAVE HOOK
   ========================================================= */
document.addEventListener("input", function (event) {
        /*الحفظ من خلال زر "حفظ البيانات"*/
        if (event.target.closest(".technical-component-card")) {
            return;
        }
    }
);
/* =========================================================
   INITIALIZE
   ========================================================= */
function connectTechnicalWordExport() {

    const button = document.getElementById("exportTechnicalFeaturesWord");
    if (!button) {
        return;
    }

    if (button.dataset.connected === "true") {
        return;
    }
    button.dataset.connected = "true";

    button.addEventListener("click", exportTechnicalFeaturesToWord);
}

function initializeTechnicalFeatures() {
    loadTechnicalFeatures();
    connectTechnicalFeaturesToComponents();
    connectTechnicalFeaturesToTypeField();
    connectTechnicalWordExport();
    updateTechnicalFeatures();
}
