sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.caracessories", {

onInit: function () {
    var oData = {
        Accessories: [
            { Category: "Visual Mods", name: "Front Bumper Kits" },
  { Category: "Visual Mods", name: "Rear Bumper Kits" },
  { Category: "Visual Mods", name: "Side Skirts" },
  { Category: "Visual Mods", name: "Roof Racks" },
  { Category: "Visual Mods", name: "Roll Cages" },
  { Category: "Visual Mods", name: "Spoilers (Low, High, GT Wing)" },
  { Category: "Visual Mods", name: "Splitters (Front Lip Spoiler)" },
  { Category: "Visual Mods", name: "Skid Plate" },
  { Category: "Visual Mods", name: "Custom Grilles" },
  { Category: "Visual Mods", name: "Custom Mirrors" },


  { Category: "Performance / Styling", name: "Exhaust Tips (Twin, Turbo, Side Exit)" },
  { Category: "Performance / Styling", name: "Carbon Hoods" },
  { Category: "Performance / Styling", name: "Vented Hoods" },
  { Category: "Performance / Styling", name: "Painted Hoods" },
  { Category: "Performance / Styling", name: "Sun Strips" },
  { Category: "Performance / Styling", name: "Engine Covers" },
  { Category: "Performance / Styling", name: "Strut Braces" },
  { Category: "Performance / Styling", name: "Intercoolers" },
  { Category: "Performance / Styling", name: "Turbo Badge" },
  { Category: "Performance / Styling", name: "Transmission Upgrade" },

  { Category: "Wheels & Tires", name: "Sports Rims" },
  { Category: "Wheels & Tires", name: "Off-Road Wheels" },
  { Category: "Wheels & Tires", name: "Lowrider Wire Wheels" },
  { Category: "Wheels & Tires", name: "Drift Wheels" },
  { Category: "Wheels & Tires", name: "Tire Smoke (Red, Blue, Green, Yellow, Purple)" },
  { Category: "Wheels & Tires", name: "Bulletproof Tires" },
  { Category: "Wheels & Tires", name: "Custom Tire Design (Lettering)" },

  { Category: "Lights & Paint", name: "Neon Kits (Front, Back, Sides)" },
  { Category: "Lights & Paint", name: "Xenon Headlights" },
  { Category: "Lights & Paint", name: "Underglow Lighting" },
  { Category: "Lights & Paint", name: "Livery / Racing Stripes" },
  { Category: "Lights & Paint", name: "Custom License Plates" },
  { Category: "Lights & Paint", name: "Window Tints" },
  { Category: "Lights & Paint", name: "Metallic Paint Finish" },
  { Category: "Lights & Paint", name: "Pearlescent Paint Finish" },

]

    };

    var oModel = new sap.ui.model.json.JSONModel(oData);
    this.getView().setModel(oModel);
},

onAddToCart: function() {
    var oList = this.byId("accessoriesList");
    var aSelectedItems = oList.getSelectedItems();
    var oCartModel = this.getOwnerComponent().getModel("cart"); // cart model at app level

    if (!oCartModel) {
        oCartModel = new sap.ui.model.json.JSONModel({ items: [] });
        this.getOwnerComponent().setModel(oCartModel, "cart");
    }

    var aCartItems = oCartModel.getProperty("/items");

    aSelectedItems.forEach(function(oItem) {
        var oData = oItem.getBindingContext().getObject();
        
        // check if already in cart
        var bExists = aCartItems.some(function(existing) {
            return existing.name === oData.name;
        });

        if (!bExists) {
            aCartItems.push(oData);
        }
    });

    oCartModel.refresh();

    sap.m.MessageToast.show("Items added to cart!");
}

    });
});

