sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.bmw", {
        onInit: function () { 
            // Initial sample data
            var oData = {
                showPrice: false,
                BMWvariants: [
                    {
                        title: "BMW 3 Series",
                        image: "https://www.bmw.co.za/content/dam/bmw/common/all-models/3-series/sedan/2022/navigation/bmw-3-series-sedan-lci-modelfinder.png",
                        price: "₹45,00,000"
                    },
                    {
                        title: "BMW 5 Series",
                        image: "https://www.bmw.co.ke/content/dam/bmw/common/all-models/5-series/sedan/2021/Navigation/bmw-5-series-sedan-POSI-modelfinder.png",
                        price: "₹65,00,000"
                    },
                    {
                        title: "BMW 7 Series",
                        image: "https://www.bmw.in/content/dam/bmw/marketIN/bmw_in/all-models/7-series/sedan/2023/740i-offer.png",
                        price: "₹1,20,00,000"
                    },
                    {
                        title: "BMW X3",
                        image: "https://www.gari.pk/images/new/cars/2020-01/1019_1_82236.jpg",
                        price: "₹75,00,000"
                    },
                    {
                        title: "BMW X5",
                        image: "https://tse1.mm.bing.net/th/id/OIP.joOWVVNTq1UjQb1W4pe-1gHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
                        price: "₹95,00,000"
                    },
                    {
                        title: "BMW i4",
                        image: "https://www.bmw.in/content/bmw/marketIN/bmw_in/en_IN/all-models/bmw-i/i4/2021/bmw-i4-highlights/jcr:content/par/offers_copy_copy_cop/items/offersitem/image.transform/linemosaic885/image.1664525094455.jpg",
                        price: "₹70,00,000"
                    }
                ]
            };

            // Create JSON model
            var oModel = new JSONModel(oData);

            // Store the "master copy" for filtering
            oModel.setProperty("/AllBMWvariants", oData.BMWvariants);

            // Set model at view level
            this.getView().setModel(oModel);
        },

        onPriceSwitchChange: function (oEvent) {
            var bState = oEvent.getParameter("state"); 
            var oModel = this.getView().getModel();
            oModel.setProperty("/showPrice", bState);
        },

        onbmwPress: function (oEvent) {
            var oItem = oEvent.getSource().getBindingContext().getObject();

            if (oItem.title === "BMW 3 Series") {
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("bmw3series", {
                    bmw3seriesindex: oItem.title 
                });
            }
        },

onCarSelected: function (evt) {
    // Works for both 'search' and 'liveChange'
    var searchString = evt.getParameter("query") || evt.getParameter("newValue") || "";
    var oModel = this.getView().getModel();
    var aAllCars = oModel.getProperty("/AllBMWvariants") || [];

    // If nothing typed → reset to all cars
    if (!searchString.trim()) {
        oModel.setProperty("/BMWvariants", aAllCars);
        return;
    }

    // Filter by title
    var aFilteredCars = aAllCars.filter(function (car) {
        var title = (car.title || "").toLowerCase();
        return title.includes(searchString.toLowerCase());
    });

    // Update model → UI updates automatically
    oModel.setProperty("/BMWvariants", aFilteredCars);
}
    });
});
