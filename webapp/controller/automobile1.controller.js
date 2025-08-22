sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.automobile1", {
        onInit: function () {
            var oData = {
                Categories: [
                    { title: "Vehicles", image: "https://as1.ftcdn.net/v2/jpg/02/52/37/18/1000_F_252371814_LxHw624mOoNF5qctkbElRhA4sQ6NWB9i.jpg" },
                    { title: "Car Accessories", image: "https://st2.depositphotos.com/1005404/42688/i/450/depositphotos_426885798-stock-photo-wheel-many-other-car-parts.jpg" },
                    { title: "Spare Parts", image: "https://static.vecteezy.com/system/resources/previews/024/952/067/large_2x/car-tools-equipment-and-accessories-set-of-automobile-accessory-spare-parts-car-3d-illustration-png.png" },
                    { title: "Apparels", image: "https://c8.alamy.com/comp/2EMC9WP/vintage-car-t-shirt-vector-mockup-apparel-custom-design-print-old-black-enclosed-limousine-car-and-grunge-lettering-classic-vehicles-repair-and-res-2EMC9WP.jpg" }
                ]
            };
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        onCategoryPress: function (oEvent) {
            var oItem = oEvent.getSource().getBindingContext().getObject();

            if (oItem.title === "Vehicles") {
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("Vehiclepages", {
                    vehicleindex: oItem.title // pass ID if needed
                });
                } 
    else if (oItem.title === "Car Accessories") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("caracessories", { accessoriesIndex: oItem.title});
            } 

             else if (oItem.title === "Spare Parts") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("spareparts", { spareIndex: oItem.title});
             }
              else if (oItem.title === "Apparels") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("apparels", { apparelsindex: oItem.title});
              }

                else if (oItem.title === "bmw") {
         var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("bmw", { bmwindex: oItem.title});
              }
            else {
                MessageToast.show("Navigation not available for this tile");
            }
        }
    });
});