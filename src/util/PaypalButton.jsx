import { useEffect, useRef } from "react";

function PaypalButton({ products, formDataRef, dataParams }) {
  const paypalRef = useRef(null);
  const initialized = useRef(false);
  const SERVER_URL = import.meta.env.VITE_SERVER_URL;

  useEffect(() => {
    if (!window.paypal) {
      console.error("PayPal SDK has not loaded.");
      return;
    }
    /*  if (!formRef.current?.checkValidity()) {
      console.log("Form is invalid");
      return;
    } */
    let copyRef = paypalRef.current;
    if (!copyRef) return;
    // Prevent initialization more than once
    if (initialized.current) return;

    initialized.current = true;

    const initializePayPal = async () => {
      window.paypal
        .Buttons({
          style: {
            shape: "rect",
            layout: "vertical",
            color: "gold",
            label: "paypal",
          },

          /* async createOrder() {
            const orderDetails = {
              cart: dataParams.cart,
              customer: formDataRef.current.customer,
              paymentMethod: formDataRef.current.paymentMethod,
            };

            const response = await fetch(`${SERVER_URL}/api/orders`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(orderDetails),
            });

            const orderData = await response.json();

            if (!response.ok || !orderData.id) {
              throw new Error("Unable to create PayPal order.");
            }

            return orderData.id;
          }, */
          createOrder(data, actions) {
            return actions.order.create({
              purchase_units: [
                {
                  amount: {
                    value: "10.00",
                  },
                },
              ],
            });
          },
          async onApprove(data, actions) {
            // Reuse your existing capture logic here.
          },
        })
        .render(paypalRef.current);

      //await buttons.render(paypalRef.current);
    };

    initializePayPal();

    return () => {
      if (copyRef) {
        copyRef = false;
      }
      /* return () => {
      if (buttons) {
        buttons.close();
      }*/
    };
  }, [dataParams]);
  return <div ref={paypalRef} id="paypal-button-container"></div>;
}

export default PaypalButton;
