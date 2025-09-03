sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.hyundai", {
        onInit: function () {
            var oData = {
                showPrice: false,
                Hyundaivariants: [
                    {
                        title: "Hyundai Creta",
                        image: "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/creta-thumbnail-pc.png",
                        price: "₹25,00,000"
                    },
                    {
                        title: "Hyundai Venue",
                        image: "https://images.91wheels.com/assets/b_images/main/models/profile/profile1640326458.jpg?width=360",
                        price: "₹65,00,000"
                    },
                    {
                        title: "Hyundai Verna",
                        image: "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/verna_thumbanil_pc.png",
                        price: "₹30,00,000"
                    },
                    {
                        title: "Hyundai Tucson",
                        image: "https://www.cvsltd.co.uk/wp-content/uploads/2020/09/Hyundai-Tucson-front-and-side-view.png",
                        price: "₹15,00,000"
                    },
                    {
                        title: "Hyundai i20",
                        image: "https://images.91wheels.com/assets/c_images/gallery/hyundai/i20/hyundai-i20-9-1652947163.jpg?q=75",
                        price: "₹10,00,000"
                    },
                    {
                        title: "Hyundai Alcazar",
                        image: "https://img.autocarindia.com/model/uploads/modelimages/Hyundai-Alcazar-120920241354.jpg",
                        price: "₹50,00,000"
                    }

                    
                ]
            };

var oModel = new sap.ui.model.json.JSONModel(oData);
this.getView().setModel(oModel);
        },

        onPriceSwitchChange: function (oEvent) {
            var bState = oEvent.getParameter("state");
            var oModel = this.getView().getModel();
            oModel.setProperty("/showPrice", bState);
        },
        
       onCarSelected2: function (evt) {
    var searchString = evt.getParameter("query") || evt.getParameter("newValue") || "";
    var oModel = this.getView().getModel();
    var aAllCars = oModel.getProperty("/AllHyundaivariants") || [];

    if (!searchString.trim()) {
        // reset
        oModel.setProperty("/Hyundaivariants", aAllCars);
        return;
    }

    var aFilteredCars = aAllCars.filter(function (car) {
        var title = (car.title || "").toLowerCase();
        return title.includes(searchString.toLowerCase());
    });

    oModel.setProperty("/Hyundaivariants", aFilteredCars);
}

    });
});
