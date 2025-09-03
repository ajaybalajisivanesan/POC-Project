sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("laderaautomobiles.controller.audi", {
        onInit: function () {

                        var oData = {
                showPrice: false, 
                AUDIvariants: [
                    {
                        title: "Audi A4",
                        image: "https://imgd.aeplcdn.com/0x0/n/cw/ec/51909/a4-exterior-right-front-three-quarter-2.jpeg",
                        price: "₹65,00,000"
                    },
                    {
                        title: "Audi A6",
                        image: "https://tse4.mm.bing.net/th/id/OIP.yV74lx-xsXyR0T3gjjvHFgHaD4?cb=thfc1&w=1000&h=525&rs=1&pid=ImgDetMain&o=7&rm=3",
                        price: "₹75,00,000"
                    },
                    {
                        title: "Audi Q3",
                        image: "https://tse4.mm.bing.net/th/id/OIP.7DCKzf8sHKIsGLU9uWYeOQHaFj?cb=thfc1&w=640&h=480&rs=1&pid=ImgDetMain&o=7&rm=3",
                        price: "₹2,20,00,000"
                    },
                    {
                        title: "Audi e-tron",
                        image: "https://file.kelleybluebookimages.com/kbb/base/evox/CP/13680/2019-Audi-e-tron-front_13680_032_2400x1800_H1H1.png",
                        price: "₹85,00,000"
                    },
                    {
                        title: "Audi R8",
                        image: "https://www.cartouchuppaint.com.au/wp-content/uploads/2016/11/Audi_R8-300x149.png",
                        price: "₹95,00,000"
                    },
                    {
                        title: "Audi Q5",
                        image: "https://cdni.autocarindia.com/Utils/ImageResizer.ashx?n=https://cms.haymarketindia.net/model/uploads/modelimages/Audi-Q5-240120221129.jpg&w=730&h=484&q=75&c=1",
                        price: "₹98,00,000"
                    }
                ]
            };

            // Create model and set at view level
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        onPriceSwitchChange2: function (oEvent) {
            var bState = oEvent.getParameter("state"); // true/false
            var oModel = this.getView().getModel();
            oModel.setProperty("/showPrice", bState);
        }
    });
});
            
  
