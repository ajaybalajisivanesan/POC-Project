sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.benz", {
        onInit: function () {
            
            var oData = {
                showPrice: false, 
                BENZvariants: [
                    {
                        title: "Mercedes-Benz A-Class",
                        image: "https://www.bmw.co.za/content/dam/bmw/common/all-models/3-series/sedan/2022/navigation/bmw-3-series-sedan-lci-modelfinder.png",
                        price: "₹45,00,000"
                    },
                    {
                        title: "Mercedes-Benz C-Class",
                        image: "https://www.bmw.co.ke/content/dam/bmw/common/all-models/5-series/sedan/2021/Navigation/bmw-5-series-sedan-POSI-modelfinder.png",
                        price: "₹65,00,000"
                    },
                    {
                        title: "Mercedes-Benz E-Class",
                        image: "https://www.bmw.in/content/dam/bmw/marketIN/bmw_in/all-models/7-series/sedan/2023/740i-offer.png",
                        price: "₹1,20,00,000"
                    },
                    {
                        title: "Mercedes-Benz S-Class",
                        image: "https://www.gari.pk/images/new/cars/2020-01/1019_1_82236.jpg",
                        price: "₹75,00,000"
                    },
                    {
                        title: "Mercedes-Benz GLA",
                        image: "https://tse1.mm.bing.net/th/id/OIP.joOWVVNTq1UjQb1W4pe-1gHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
                        price: "₹95,00,000"
                    },
                    {
                        title: "Mercedes-Benz GLE",
                        image: "https://www.bmw.in/content/bmw/marketIN/bmw_in/en_IN/all-models/bmw-i/i4/2021/bmw-i4-highlights/jcr:content/par/offers_copy_copy_cop/items/offersitem/image.transform/linemosaic885/image.1664525094455.jpg",
                        price: "₹70,00,000"
                    }
                ]
            };

            // Create model and set at view level
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        onPriceSwitchChange3: function (oEvent) {
            var bState = oEvent.getParameter("state"); // true/false
            var oModel = this.getView().getModel();
            oModel.setProperty("/showPrice", bState);
        }
    });
});


