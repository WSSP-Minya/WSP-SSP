/* =========================================================
   CHLORINE LEAK SYSTEM
   ========================================================= */

function renderChlorineLeakTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            system: [],
            pumps: [],
            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title:
                "منظومة التعامل مع تسريب الكلور",

            columns: [

                {
                    key: "systemType",
                    label: "نوع المنظومة",
                    type: "select",
                    options: [
                        "برج التعادل",
                        "بئر الإعدام",
                        "كبسولة"
                    ]
                },

                {
                    key: "sodaTankOrDisposalWell",
                    label:
                        "حجم خزان الصودا / حجم بئر الإعدام (م³)",
                    type: "text"
                },

                {
                    key: "sodaConcentration",
                    label: "تركيز الصودا",
                    type: "text"
                },

                {
                    key: "tankWellCapsuleCondition",
                    label:
                        "حالة خزان الصودا / بئر الإعدام / كبسولة الإعدام",
                    type: "text"
                },

                {
                    key: "sensorCount",
                    label: "عدد الحساسات",
                    type: "number",
                    step: "1"
                },

                {
                    key: "sensorCondition",
                    label: "حالة الحساسات",
                    type: "text"
                },

                {
                    key: "oxygenDeviceCount",
                    label: "عدد أجهزة الأكسجين",
                    type: "number",
                    step: "1"
                },

                {
                    key: "oxygenDeviceCondition",
                    label: "حالة أجهزة الأكسجين",
                    type: "text"
                },

                {
                    key: "alarmLeakageOperation",
                    label:
                        "طريقة عمل منظومة الإنذار والتسريب",
                    type: "select",
                    options: ["اتوماتيك", "يدوى"]
                }
            ],

            data: data.system,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title:
                "الطلمبات والمحركات الكهربائية",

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
                    options: ["طلمبات","محركات كهربائية"]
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
            "منظومة التعامل مع تسريب الكلور",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "منظومة التعامل مع تسريب الكلور"
    );
}