/* =========================================================
   CHLORINE ROOM
   ========================================================= */

function renderChlorineRoomTechnicalFeatures(
    container,
    savedData = null
) {

    const data =
        savedData || {

            chlorinePumps: [],
            boosters: [],
            cylinderStore: [],
            attachments: []
        };


    createTechnicalTable(
        container,
        {
            title: "بيانات عنبر الكلور",

            columns: [

                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
                },

                {
                    key: "type",
                    label: "النوع",
                    type: "text"
                },

                {
                    key: "count",
                    label: "العدد",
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
                    key: "brand",
                    label: "الماركة",
                    type: "text"
                },

                {
                    key: "capacity",
                    label: "السعة (كجم)",
                    type: "number"
                },

                {
                    key: "injectionPoint",
                    label: "مكان الحقن",
                    type: "text"
                },

                {
                    key: "injectionLines",
                    label: "عدد خطوط الحقن",
                    type: "number",
                    step: "1"
                },

                {
                    key: "operation",
                    label: "طريقة التشغيل",
                    type: "text"
                }
            ],

            data: data.chlorinePumps,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "البوسترات",

            columns: [

                {
                    key: "stage",
                    label: "المرحلة",
                    type: "text"
                },

                {
                    key: "type",
                    label: "الصنف",
                    type: "text"
                },

                {
                    key: "count",
                    label: "العدد",
                    type: "number",
                    step: "1"
                },

                {
                    key: "basic",
                    label: "أساسي",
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

            data: data.boosters,
            addRow: true
        }
    );


    createTechnicalTable(
        container,
        {
            title: "مخزن اسطوانات الكلور",

            columns: [

                {
                    key: "capacity",
                    label: "السعة (طن)",
                    type: "number"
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
                    key: "coverageDays",
                    label: "مقدار التغطية لأيام التشغيل",
                    type: "number"
                },

                {
                    key: "ventilation",
                    label: "التهوية",
                    type: "checkbox"
                },

                {
                    key: "scale",
                    label: "الميزان",
                    type: "checkbox"
                },

                {
                    key: "pressureGauge",
                    label: "قياس ضغط الاسطوانات",
                    type: "checkbox"
                },

                {
                    key: "evaporators",
                    label: "المبخرات",
                    type: "checkbox"
                },

                {
                    key: "autoChanger",
                    label: "جهاز تحويل اتوماتيك",
                    type: "checkbox"
                },

                {
                    key: "lines",
                    label: "عدد الخطوط",
                    type: "number",
                    step: "1"
                }
            ],

            data: data.cylinderStore,
            addRow: true
        }
    );


    const getAttachments =
        createTechnicalAttachments(
            container,
            "عنبر الكلور",
            data.attachments
        );

    container._getAttachments =
        getAttachments;

    createTechnicalSaveButton(
        container,
        "عنبر الكلور"
    );
}

