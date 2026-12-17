/* =========================================================
   FLOW METERS
   ========================================================= */

function renderFlowMetersTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            rows: [],
            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title:
                "أجهزة القياس والتصرف",

            columns: [

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    step: "1"
                },

                {
                    key: "type",
                    label: "النوع",
                    type: "text"
                },

                {
                    key: "measurementType",
                    label: "لحظى / تراكمى",
                    type: "text"
                },

                {
                    key: "model",
                    label: "الموديل",
                    type: "text"
                },

                {
                    key: "country",
                    label: "بلد الصنع",
                    type: "text"
                },

                {
                    key: "condition",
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
            "أجهزة القياس والتصرف",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "أجهزة القياس والتصرف"
    );
}



