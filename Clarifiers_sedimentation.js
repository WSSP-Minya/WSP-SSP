/* =========================================================
   CLARIFIERS
   ========================================================= */

function renderClarifiersTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            clarifiers: [],
            rapidMixers: [],
            slowMixers: [],
            bridges: [],
            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title: "المروقات",

            columns: [

                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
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
                },

                {
                    key: "shape",
                    label: "الشكل",
                    type: "text"
                },

                {
                    key: "clarifierVolume",
                    label: "حجم المروق الواحد (م³)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "surfaceLoading",
                    label: "الحمل السطحى (م³/م²/يوم)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "detentionTime",
                    label: "زمن مكث المياه",
                    type: "number",
                    min: 0,
                    step: "any"
                }
            ],

            data: data.clarifiers,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "القلابات السريعة",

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
                    key: "power",
                    label: "القدرة (كيلو وات)",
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

            data: data.rapidMixers,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "القلابات البطيئة",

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
                    key: "power",
                    label: "القدرة (كيلو وات)",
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

            data: data.slowMixers,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "كباري المروقات",

            columns: [

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    min: 0,
                    step: "1"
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

            data: data.bridges,
            addRow: true
        }
    );


    const getAttachments =
        createTechnicalAttachments(
            container,
            "المروقات",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "المروقات"
    );
}


/* =========================================================
   SEDIMENTATION BASINS
   ========================================================= */

function renderSedimentationBasinsTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            basins: [],
            bridges: [],
            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title: "أحواض الترسيب",

            columns: [

                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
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
                },

                {
                    key: "shape",
                    label: "الشكل",
                    type: "text"
                },

                {
                    key: "basinVolume",
                    label: "حجم حوض الترسيب الواحد (م³)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "surfaceLoading",
                    label: "الحمل السطحى (م³/م²/يوم)",
                    type: "number",
                    min: 0,
                    step: "any"
                },

                {
                    key: "detentionTime",
                    label: "زمن مكث المياه",
                    type: "number",
                    min: 0,
                    step: "any"
                }
            ],

            data: data.basins,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "كباري أحواض الترسيب",

            columns: [

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    min: 0,
                    step: "1"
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

            data: data.bridges,
            addRow: true
        }
    );


    const getAttachments =
        createTechnicalAttachments(
            container,
            "أحواض الترسيب",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "أحواض الترسيب"
    );
}

