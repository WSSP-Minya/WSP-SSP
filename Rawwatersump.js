
/* =========================================================
   RAW WATER SUMP
   ========================================================= */
function renderRawWaterSumpTechnicalFeatures(container, savedData = null) {
    const data = savedData || {
            rows: [],
            attachments: []
        };

    createTechnicalTable(container, {
            title: "بيارة العكرة",
            columns: [              
                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    step: "1"
                },

                {
                    key: "volume",
                    label: "الحجم (م³)",
                    type: "number"
                },

                {
                    key: "disinfection",
                    label: "طريقة التطهير",
                    type: "text"
                }
            ],

            data: data.rows,
            addRow: false
        }
    );

    const getAttachments = createTechnicalAttachments(container, "بيارة العكرة", data.attachments);
    container._getAttachments = getAttachments;
    createTechnicalSaveButton(container, "بيارة العكرة");
}






