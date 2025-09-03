sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("laderaautomobiles.controller.carousel", {
      onInit() {
      },

      onPurchaseChange: function (oEvent) {
    var sKey = oEvent.getParameter("selectedItem").getKey();
    sap.m.MessageToast.show("You selected: " + sKey);

    // Example navigation logic
    switch (sKey) {
        case "finance":
            this.getOwnerComponent().getRouter().navTo("finance");
            break;
        case "warranty":
            this.getOwnerComponent().getRouter().navTo("warranty");
            break;
        case "publications":
            this.getOwnerComponent().getRouter().navTo("publications");
            break;
    }
}
  });
});