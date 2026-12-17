
/* =========================================================
   CEB SYSTEM
   ========================================================= */

function renderCEBTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            pumps: [],
            tanks: [],
            attachments: []
        };


    /* =====================================================
       الطلمبات
       ===================================================== */

    createTechnicalTable(
        container,
        {
            title: "الطلمبات",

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
                    min: 0,
                    step: "1"
                },

                {
                    key: "basic",
                    label: "أساسى",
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
                    key: "designFlow",
                    label: "التصرف التصميمي (ل/ث)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "power",
                    label: "القدرة (كيلو وات)",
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
                },

                {
                    key: "rpm",
                    label: "عدد اللفات (لفة/دقيقة)",
                    type: "number",
                    min: 0,
                    step: "any"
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


    /* =====================================================
       التانكات
       ===================================================== */

    createTechnicalTable(
        container,
        {
            title: "التانكات",

            columns: [

                {
                    key: "tankCount",
                    label: "عدد تنكات تخزين الكيمياويات",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "tankType",
                    label: "نوع التانك",
                    type: "text"
                },

                {
                    key: "tankCapacity",
                    label: "سعة التانك (م³)",
                    type: "number",
                    min: 0,
                    step: "any"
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

            data: data.tanks,
            addRow: true
        }
    );


    /* =====================================================
       المرفقات
       ===================================================== */

    const getAttachments =
        createTechnicalAttachments(
            container,
            "منظومة CEB",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "منظومة CEB"
    );
}


/* =========================================================
   CIP SYSTEM
   ========================================================= */

function renderCIPTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            pumps: [],
            tanks: [],
            cartridgeFilters: [],
            heater: [],
            attachments: []
        };


    /* =====================================================
       الطلمبات
       ===================================================== */

    createTechnicalTable(container, {
            title: "الطلمبات",
            columns: [
                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
                },

                {
                    key: "type",
                    label: "الصنف",
                    type: "select"
                   
                },

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "basic",
                    label: "أساسى",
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
                    key: "designFlow",
                    label: "التصرف التصميمي (ل/ث)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "power",
                    label: "القدرة",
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
                },

                {
                    key: "rpm",
                    label: "عدد اللفات (لفة/دقيقة)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "capacity",
                    label: "السعة",
                    type: "number",
                    min: 0,
                    step: "any"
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


    /* =====================================================
       التانكات
       ===================================================== */

    createTechnicalTable(
        container,
        {
            title: "التانكات",

            columns: [

                {
                    key: "tankCount",
                    label: "عدد تنكات تخزين الكيمياويات",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "tankType",
                    label: "نوع التانك",
                    type: "text"
                },

                {
                    key: "tankCapacity",
                    label: "سعة التانك (م³)",
                    type: "number",
                    min: 0,
                    step: "any"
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

            data: data.tanks,
            addRow: true
        }
    );


    /* =====================================================
       كارتلج فلتر
       ===================================================== */

    createTechnicalTable(
        container,
        {
            title: "كارتلج فلتر",

            columns: [

                {
                    key: "count",
                    label: "عدد كارتلج فلتر",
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
                    key: "maxPressure",
                    label: "أقصى ضغط (بار)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "diameter",
                    label: "قطره (بوصة)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "condition",
                    label: "حالة الكارتلج",
                    type: "text"
                }
            ],

            data: data.cartridgeFilters,
            addRow: true
        }
    );


    /* =====================================================
       السخان الكهربائى
       ===================================================== */

    createTechnicalTable(
        container,
        {
            title: "السخان الكهربائى",

            columns: [

                {
                    key: "count",
                    label: "عدد",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "basic",
                    label: "أساسى",
                    type: "number",
                    min: 0,
                    step: "1"
                },

                {
                    key: "spare",
                    label: "احتياطى",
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
                    key: "power",
                    label: "القدرة (كيلو وات)",
                    type: "number",
                    min: 0,
                    step: "any"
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

            data: data.heater,
            addRow: true
        }
    );


    /* =====================================================
       المرفقات
       ===================================================== */

    const getAttachments =
        createTechnicalAttachments(
            container,
            "منظومة CIP",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "منظومة CIP"
    );
}
