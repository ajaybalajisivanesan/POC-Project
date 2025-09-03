sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.volkswagon", {
        onInit: function () {
            

          
            var oData = {
                showPrice: false, 
    
    "volkswagonvariants": [
        {
            "title": "Volkswagen Polo",
            "image": "https://www.vertuvolkswagen.com/new/vertu/car/volkswagen/polo/Polo-SE%5E1500x1000%5E.jpg"
        },
        {
            "title": "Volkswagen Vento",
            "image": "https://www.drivespark.com/car-image/cars/24861794-volkswagen_vento.jpg" 
        },
        {
            "title": "Volkswagen Virtus",
            "image": "https://vwbangaloresouth.com/assets/front/images/virtuswhite.png"
        },
        {
            "title": "Volkswagen Taigun",
            "image": "https://tse1.mm.bing.net/th/id/OIP.hXl1uk8CnZWyUfuZg0VDygHaEc?cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3"
        },
        {
            "title": "Volkswagen Tiguan",
            "image": "https://cdn1.acedms.com/uploads/category/volkswagen/20170925111149000000-449218064416050497.png"
        },
        {
            "title": "Volkswagen Passat",
            "image": "https://cdn.wheel-size.com/automobile/body/volkswagen-passat-2014-2019-1637594773.6922715.jpg"
        }
    ]
}


            // Create model and set at view level
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        onPriceSwitchChange4: function (oEvent) {
            var bState = oEvent.getParameter("state"); // true/false
            var oModel = this.getView().getModel();
            oModel.setProperty("/showPrice", bState);
        }
    });
});

