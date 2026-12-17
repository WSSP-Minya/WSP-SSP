/* =========================================================
   ALUM
   ========================================================= */

function renderAlumTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            alum: [],
            mixers: [],
            pumps: [],
            injectionLines: [],
            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title: "بيانات الشبة",

            columns: [

                {
                    key: "user",
                    label: "المستخدم",
                    type: "select",
                   options: ["صلبة","سائلة"]
                },

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "tankCapacity",
                    label: "سعة التانك (م³)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "type",
                    label: "النوع",
                    type: "text"
                },

                {
                    key: "preparationTankCapacity",
                    label: "سعة حوض التحضير (م³)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "condition",
                    label: "الحالة",
                    type: "text"
                },

                {
                    key: "mixing",
                    label: "التقليب",
                    type: "text"
                }
            ],

            data: data.alum,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "قلابات الشبة",

            columns: [

                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
                },

                {
                    key: "basic",
                    label: "أساسي",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "spare",
                    label: "احتياطي",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "type",
                    label: "النوع",
                    type: "text"
                },

                {
                    key: "country",
                    label: "بلد المنشأ",
                    type: "text"
                },

                {
                    key: "speed",
                    label: "السرعة (لفة/دقيقة)",
                    type: "number",
                    min: 0,
                    step: "any"
                }
            ],

            data: data.mixers,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "طلمبات الشبة",

            columns: [

                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
                },

                {
                    key: "basic",
                    label: "أساسي",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "spare",
                    label: "احتياطي",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "type",
                    label: "النوع",
                    type: "text"
                },

                {
                    key: "designFlow",
                    label: "التصرف التصميمى (لتر/ساعة)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "country",
                    label: "بلد المنشأ",
                    type: "text"
                },

                {
                    key: "calibration",
                    label: "المعايرة",
                    type: "text"
                },

                {
                    key: "injectionPoint",
                    label: "نقطة الحقن",
                    type: "text"
                },

                {
                    key: "speed",
                    label: "السرعة (لفة/دقيقة)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "head",
                    label: "الرفع (م)",
                    type: "number",
                    min: 0,
                    step: "any"
                }
            ],

            data: data.pumps,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "خطوط الحقن",

            columns: [

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "basic",
                    label: "الأساسي",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "spare",
                    label: "الاحتياطي",
                    type: "number",
                    min: 0,
                    step: "1"
                }
            ],

            data: data.injectionLines,
            addRow: true
        }
    );


    const getAttachments =
        createTechnicalAttachments(
            container,
            "الشبة",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "الشبة"
    );
}
