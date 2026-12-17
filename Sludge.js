/* =========================================================
   SLUDGE
   ========================================================= */

function renderSludgeTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            sludge: [],
            pumps: [],
            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title: "الروبة",

            columns: [

                {
                    key: "treatmentType",
                    label: "نوع المعالجة",
                    type: "select",
                    options: [
                        "لايوجد معالجة",
                        "التجفيف الطبيعى",
                        "التجفيف الميكانيكى"
                    ]
                },

                {
                    key: "disposalMethod",
                    label: "طريقة الصرف",
                    type: "select",
                    options: [
                        "صرف مباشر",
                        "غير مباشر بالتخفيف",
                        "لايوجد صرف"
                    ]
                },

                {
                    key: "sedimentHandling",
                    label: "التعامل مع الرواسب",
                    type: "text"
                },

                {
                    key: "dischargeLocation",
                    label: "مكان صرف الروبة والغسيل",
                    type: "text"
                },

                {
                    key: "dischargeSchedule",
                    label: "مواعيد الصرف",
                    type: "text"
                },

                {
                    key: "wellCount",
                    label: "عدد آبار الروبة",
                    type: "number",
                    step: "1"
                },

                {
                    key: "wellVolume",
                    label: "حجم بئر الروبة (م³)",
                    type: "number"
                },

                {
                    key: "condition",
                    label: "الحالة",
                    type: "text"
                }
            ],

            data: data.sludge,
            addRow: false
        }
    );


    createTechnicalTable(
        container,
        {
            title: "طلمبات ومحركات",

            columns: [

                {
                    key: "type",
                    label: "الصنف",
                    type: "select",
                   options: ["طلمبات", "محركات كهربائية"]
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
                },

                {
                    key: "condition",
                    label: "الحالة",
                    type: "text"
                }
            ],

            data: data.pumps,
            addRow: true
        }
    );


    const getAttachments =
        createTechnicalAttachments(
            container,
            "الروبة",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "الروبة"
    );
}
