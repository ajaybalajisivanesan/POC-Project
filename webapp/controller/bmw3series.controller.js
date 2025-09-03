sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("laderaautomobiles.controller.bmw3series", {
    onAddToCart: function () {
      sap.m.MessageToast.show("Car added to cart!");
    }


  });
});