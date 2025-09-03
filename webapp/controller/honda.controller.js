sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.honda", {
        onInit: function () {
             var oData = {
                showPrice: false,
                Hondavariants: [
                    {
                        title: "Honda City",
                        image: "https://images.carandbike.com/car-images/colors/honda/city/honda-city-radiant-red-metallic.jpg?v=1677758982",
                        price: "₹20,00,000"
                    },
                    {
                        title: "Honda Amaze",
                        image: "https://imgd.aeplcdn.com/600x337/n/7q7i64a_1529415.jpg?q=75",
                        price: "₹55,00,000"
                    },
                    {
                        title: "Honda Elevate",
                        image: "https://cdni.autocarindia.com/utils/imageresizer.ashx?n=https://cms.haymarketindia.net/model/uploads/modelimages/Honda-Elevate-070620231227.jpg",
                        price: "₹10,00,000"
                    },
                    {
                        title: "Honda WR-V",
                        image: "https://imgd-ct.aeplcdn.com/664x415/n/cw/ec/134205/new-wr-v-right-front-three-quarter.jpeg?isig=0&q=80",
                        price: "₹12,00,000"
                    },
                    {
                        title: "Honda Jazz",
                        image: "https://www.honda.co.uk/content/dam/central/cars/jazz-hybrid/mmc-24ym/Honda-jazz-hybrid-compare-01-1024x576.png/_jcr_content/renditions/c3.png",
                        price: "₹9,00,000"
                    },
                    {
                        title: "Honda Civicr",
                        image: "https://imgd.aeplcdn.com/642x336/n/cw/ec/27074/civic-exterior-right-front-three-quarter-148156.jpeg?q=85",
                        price: "₹25,00,000"
                    }

                    
                ]
            };

var oModel = new sap.ui.model.json.JSONModel(oData);
this.getView().setModel(oModel);
        }
        
    });
});