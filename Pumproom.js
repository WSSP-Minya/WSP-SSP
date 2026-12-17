/* =========================================================
   PUMP ROOM GENERIC
   ========================================================= */
function renderPumpRoomTechnicalFeatures(container, savedData = null, componentName = "") {
    const data = savedData || {
            pumps: [],
            attachments: []
        };

    createTechnicalTable(container, {
            title: "الطلمبات والمحركات الكهربائية",
            columns: [
                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
                },
                {
                    key: "type",
                    label: "الصنف",
                    type: "select",
                    options: [
                        "طلمبات",
                        "محركات كهربائية"
                    ]
                },

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    step: "1"
                },

                {
                    key: "basic",
                    label: "أساسى",
                    type: "number",
                    step: "1"
                },

                {
                    key: "spare",
                    label: "احتياطي",
                    type: "number",
                    step: "1"
                },

                {
                    key: "designFlow",
                    label: "التصرف التصميمي (ل/ث)",
                    type: "number"
                },

                {
                    key: "power",
                    label: "القدرة (كيلو وات)",
                    type: "number"
                },

                {
                    key: "head",
                    label: "الرفع (م)",
                    type: "number"
                },

                {
                    key: "rpm",
                    label: "عدد اللفات (لفة/دقيقة)",
                    type: "number"
                },                
                {
                    key: "country",
                    label: "بلد الصنع",
                    type: "text"
                }
            ],

            data: data.pumps,
            addRow: true
        }
    );

    const getAttachments = createTechnicalAttachments(container, componentName, data.attachments);
    container._getAttachments = getAttachments;
    createTechnicalSaveButton(container, componentName);
}
/* =========================================================
   RAW WATER PUMP ROOM
   ========================================================= */
function renderRawWaterPumpRoomTechnicalFeatures(container, savedData = null) {
    renderPumpRoomTechnicalFeatures(container, savedData, "عنبر طلمبات العكرة");
}
/* =========================================================
   FILTERED WATER PUMP ROOM
   ======================================================== */
function renderFilteredWaterPumpRoomTechnicalFeatures(container, savedData = null) {
    renderPumpRoomTechnicalFeatures(container, savedData, "عنبر طلمبات المرشحة");
}
/* =========================================================
   RAW + FILTERED
   ========================================================= */

function renderRawAndFilteredPumpRoomTechnicalFeatures(
    container,
    savedData = null
) {

    renderPumpRoomTechnicalFeatures(
        container,
        savedData,
        "عنبر طلمبات المياه العكرة والمرشحة"
    );
}
