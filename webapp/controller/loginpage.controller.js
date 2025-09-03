sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("myapp.controller.Login", {

    onLoginPress: function () {
      var oUser = this.byId("username").getValue();
      var oPass = this.byId("password").getValue();

      if (oUser === "admin" && oPass === "1234") {
        sap.m.MessageToast.show("Login successful!");


 this.getOwnerComponent().getRouter().navTo("carousel", { carouselindex: 0 

 });

      } else {
        sap.m.MessageToast.show("Invalid credentials");
      }
    },

    onRegisterPress: function () {
      MessageToast.show("Redirect to Register Page...");
    }
  });
});