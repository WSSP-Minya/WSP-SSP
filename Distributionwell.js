/* =========================================================
   DISTRIBUTION WELL
   ========================================================= */
function renderDistributionWellTechnicalFeatures(container, savedData = null) {
    const data = savedData || {
            rows: [],
            attachments: []
        };
    createTechnicalTable(container, {
            title: "بئر التوزيع",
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
            addRow: true
        }
    );
    const getAttachments = createTechnicalAttachments(container, "بئر التوزيع", data.attachments);

    container._getAttachments = getAttachments;
    createTechnicalSaveButton(container, "بئر التوزيع");
}