/* =========================================================
   FILTERS
   ========================================================= */

function renderFiltersTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            filters: [],
            media: [],
            washPumps: [],
            modules: [],
            attachments: []
        };


    const ultrafiltration =
        isUltrafiltrationSystem();


    /* =====================================================
       جدول المرشحات
       يظهر فقط في الأنظمة غير الفائق
       ===================================================== */

    if (!ultrafiltration) {

        createTechnicalTable(
            container,
            {
                title: "المرشحات",

                columns: [

                    {
                        key: "stage",
                        label: "المرحلة",
                        type: "text"
                    },

                    {
                        key: "filterCount",
                        label: "عدد المرشحات",
                        type: "number",
                        step: "1"
                    },

                    {
                        key: "basic",
                        label: "الأساسي",
                        type: "number",
                        step: "1"
                    },

                    {
                        key: "spare",
                        label: "الاحتياطي",
                        type: "number",
                        step: "1"
                    },

                    {
                        key: "filterVolume",
                        label: "حجم المرشح الواحد الحمل السطحى (م³)",
                        type: "number"
                    },

                    {
                        key: "filterFlow",
                        label: "تصرف المرشح الحمل السطحى (م³/ساعة)",
                        type: "number"
                    },

                    {
                        key: "filtrationSystem",
                        label: "منظومة الترشيح",
                        type: "text"
                    },

                    {
                        key: "flowMeasurement",
                        label: "قياس التصرف لكل مرشح",
                        type: "text"
                    }
                ],

                data: data.filters,
                addRow: true
            }
        );


        /* =================================================
           توصيف الوسط الترشيحي
           يظهر فقط في الترشيح التقليدي
           ================================================= */

        createTechnicalTable(
            container,
            {
                title: "توصيف الوسط الترشيحي",

                columns: [

                    {
                        key: "gravelDiameter",
                        label: "قطر الوسط الزلطى (مم)",
                        type: "number"
                    },

                    {
                        key: "gravelDepth",
                        label: "العمق (سم)",
                        type: "number"
                    },

                    {
                        key: "gravelCondition",
                        label: "الحالة",
                        type: "text"
                    },

                    {
                        key: "gravelYear",
                        label:
                            "سنة نزول الوسط (تغيير / تزويد)",
                        type: "text"
                    },

                    {
                        key: "sandDiameterGradient",
                        label:
                            "القطر / التدرج الوسط الرملى (مم)",
                        type: "text"
                    },

                    {
                        key: "sandDepth",
                        label: "العمق (سم)",
                        type: "number"
                    },

                    {
                        key: "sandCondition",
                        label: "الحالة",
                        type: "text"
                    },

                    {
                        key: "sandYear",
                        label:
                            "سنة نزول الوسط (تغيير / تزويد)",
                        type: "text"
                    }
                ],

                data: data.media,
                addRow: true
            }
        );
    }


    /* =====================================================
       طلمبات غسيل المرشحات
       تظهر في جميع الحالات
       ===================================================== */

    createTechnicalTable(
        container,
        {
            title: "طلمبات غسيل المرشحات",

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
                }
            ],

            data: data.washPumps,
            addRow: true
        }
    );
    /* =====================================================
       Modules
       يظهر فقط في الترشيح الفائق
       ===================================================== */

    if (ultrafiltration) {

        createTechnicalTable(
            container,
            {
                title: "Modules",

                columns: [

                    {
                        key: "containerCount",
                        label: "1 container",
                        type: "number",
                        min: 0,
                        step: "1"
                    },

                    {
                        key: "material",
                        label: "مادة الصنع",
                        type: "text"
                    },

                    {
                        key: "poreSize",
                        label: "حجم الثقوب (micro)",
                        type: "number",
                        min: 0,
                        step: "any"
                    },

                    {
                        key: "membraneArea",
                        label: "مساحة الغشاء (م²)",
                        type: "number",
                        min: 0,
                        step: "any"
                    },

                    {
                        key: "country",
                        label: "بلد الصنع",
                        type: "text"
                    }
                ],

                data: data.modules,
                addRow: true
            }
        );
    }


    /* =====================================================
       المرفقات
       ===================================================== */

    const getAttachments =
        createTechnicalAttachments(
            container,
            "المرشحات",
            data.attachments
        );

    container._getAttachments =
        getAttachments;


    /* =====================================================
       حفظ البيانات
       ===================================================== */

    createTechnicalSaveButton(
        container,
        "المرشحات"
    );
}
