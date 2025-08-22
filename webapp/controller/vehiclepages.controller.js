sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.vehiclepages", {
        onInit: function () {

            var oData = {
                Vehicletypes: [
                    { title: "BMW", image: "https://www.i4talk.com/attachments/bmw-i4-mineral-white-metallic-jpg.863/" },
                    { title: "Audi", image: "https://img.sm360.ca/ir/w640h390c/images/newcar/ca/2023/audi/e-tron-gt-quattro/base-e-tron/coupe/exteriorColors/2023_audi_e-tron-gt-quattro_base_032_gsn.png" },
                    { title: "Mercedes-Benz", image: "https://www.mercedes-benz.com.au/content/dam/hq/passengercars/cars/a-class/hatchback-w177-fl-pi/modeloverview/08-2022/images/mercedes-benz-a-class-w177-696x392-08-2022.jpg" },
                    { title: "volkswagan", image:  "https://imgd-ct.aeplcdn.com/0x0/n/cw/ec/101055/virtus-exterior-right-front-three-quarter.jpeg?isig=0&q=75"},
                    { title: "Hyundai", image: "https://cut-images.roadster.com/uploads/759362-1647630836_1280.png" },
                    { title: "honda", image: "https://content.carlelo.com/uploads/variant-option/gWIWnKM84Yo6GJ6Dn4o63V4qLYBWqN4CrpCJ2MtL.webp"},
                    
                ]
            };
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);



        },
 onVehiclePress: function (oEvent) {
            var oItem = oEvent.getSource().getBindingContext().getObject();

            if (oItem.title === "BMW") {
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("bmw", {
                    bmwindex: oItem.title // pass ID if needed
                });
                } 
                
  else if (oItem.title === "Audi") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("audi", { audiindex: oItem.title});
            } 

                 else if (oItem.title === "Mercedes-Benz") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("benz", { benzindex: oItem.title});
            } 

            else if (oItem.title === "volkswagan") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("volkswagon", { volkswagonindex: oItem.title});
            } 

                 else if (oItem.title === "Hyundai") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("hyundai", { hyundaiindex: oItem.title});
            } 

                        else if (oItem.title === "honda") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("honda", { hondaindex: oItem.title});
            } 

        }
});
});
