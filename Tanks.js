
/* =========================================================
   TANKS
   ========================================================= */

function renderTanksTechnicalFeatures(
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
            title: "الخزانات",

            columns: [

                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
                },

                {
                    key: "type",
                    label: "النوع",
                    type: "select",
                    options: [
                        "الخزان الارضى",
                        "الخزان العلوى",
                        "خزان اسفل المرشحات",
                        "خزان بيارة الطلمبات المرشحة"
                    ]
                },

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    step: "1"
                },

                {
                    key: "storageCapacity",
                    label: "السعة التخزينية (م³)",
                    type: "number"
                },

                {
                    key: "ventilationPipes",
                    label: "أسلاك تهوية",
                    type: "checkbox"
                },

                {
                    key: "ladders",
                    label: "سلالم",
                    type: "checkbox"
                },

                {
                    key: "covers",
                    label: "أغطية",
                    type: "checkbox"
                },

                {
                    key: "needsRehabilitation",
                    label: "يحتاج إلى تأهيل",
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
            "الخزانات",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "الخزانات"
    );
}
