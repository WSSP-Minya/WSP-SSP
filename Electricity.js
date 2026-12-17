/* =========================================================
   GENERATOR ROOM
   ========================================================= */

function renderGeneratorRoomTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            rows: [
                {
                    equipment: "المولد الكهربائى",
                    count: "",
                    power: "",
                    rpm: "",
                    fuelReserve: "",
                    status: ""
                }
            ],

            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title: "بيانات المولد الكهربائى",

            columns: [

                {
                    key: "equipment",
                    label: "المعدة",
                    type: "static",
                    defaultValue: "المولد الكهربائى"
                },

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "power",
                    label: "القدرة (كيلو وات)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "rpm",
                    label: "اللفات (لفة/دقيقة)",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "fuelReserve",
                    label: "احتياطي الوقود (لتر)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "status",
                    label: "الحالة",
                    type: "text"
                }
            ],

            data: data.rows,
            addRow: true
        }
    );


    const getAttachments =
        createTechnicalAttachments(
            container,
            "عنبر المولد الكهربائى",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "عنبر المولد الكهربائى"
    );
}


/* =========================================================
   TRANSFORMER ROOM
   ========================================================= */

function renderTransformerRoomTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            rows: [
                {
                    equipment: "المحول الكهربائى",
                    count: "",
                    power: "",
                    status: ""
                }
            ],

            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title: "بيانات المحول الكهربائى",

            columns: [

                {
                    key: "equipment",
                    label: "المعدة",
                    type: "static",
                    defaultValue: "المحول الكهربائى"
                },

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "power",
                    label: "القدرة (كيلو وات)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "status",
                    label: "الحالة",
                    type: "text"
                }
            ],

            data: data.rows,
            addRow: true
        }
    );


    const getAttachments =
        createTechnicalAttachments(
            container,
            "عنبر المحول الكهربائى",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "عنبر المحول الكهربائى"
    );
}
