import { useEffect, useRef } from "react";
import { languages } from "../scripts/translation.js";
function PaypalButton({ selectedLanguage, formDataRef, dataParams }) {
  const paypalRef = useRef(null);
  const initialized = useRef(false);
  const dataParamsRef = useRef(dataParams);

  const SERVER_URL = import.meta.env.VITE_SERVER_URL;
  console.log("Current dataParams:", dataParams);
  useEffect(() => {
    dataParamsRef.current = dataParams;

    console.log(
      "UPDATED PAYPAL REF:",
      JSON.stringify(dataParamsRef.current, null, 2),
    );
  }, [dataParams]);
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

          async createOrder() {
            console.log("Current dataParams ref:", dataParamsRef.current);
            console.log("Cart:", dataParamsRef.current?.cart);
            try {
              const params = dataParamsRef.current;
              if (!params?.cart?.length) {
                throw new Error("cart is empty.");
              }
              const response = await fetch(`${SERVER_URL}/api/orders`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(params),
              });

              //const orderData = await response.json();
              const result = await response.json();
              console.log("Backend status:", response.status);
              console.log("Backend result:", result);
              if (!response.ok || !result.id) {
                throw new Error("Unable to create PayPal order.");
              }

              return result.id;
            } catch (error) {
              console.log("create order error", error);
              throw error;
            }
          },

          async onApprove(data, actions) {
            try {
              //7. Approve the order on the server

              const response = await fetch(
                `${SERVER_URL}/api/orders/${data.orderID}/capture`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                },
              );

              //24. return the result from the server to the front-end
              const result = await response.json();
              /* codLoaderHandler(result); */
              // Three cases to handle:
              //   (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
              //   (2) Other non-recoverable errors -> Show a failure message
              //   (3) Successful transaction -> Show confirmation or thank you message
              const errorDetail = result?.details?.[0];

              if (errorDetail?.issue === "INSTRUMENT_DECLINED") {
                // (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
                // recoverable state, per
                // https://developer.paypal.com/docs/checkout/standard/customize/handle-funding-failures/
                //return actions.restart();
                if (!data.card) {
                  return actions.restart();
                }
                throw new Error(`${languages[selectedLanguage]?.cardDecline}`);
              } else if (errorDetail) {
                // (2) Other non-recoverable errors -> Show a failure message
                throw new Error(
                  `${errorDetail.description} (${result.debug_id})`,
                );
              }
              //25. Fallback if payment wasn't completed use the result from the server to show the error message
              //adjust the reulst here since returned data have different format
              //from the original order details passed to server.js side
              else if (!result.paypal.purchase_units) {
                throw new Error(JSON.stringify(result.paypal));
              } else {
                // (3) Successful transaction -> Show confirmation or thank you message
                // Or go to another URL:  actions.redirect('thank_you.html');

                if (result.googleScript.success) {
                  /*  showCODloader();
                        openGlobalAuth(); */
                  /*  const inputElems = document.querySelectorAll(".paypal-init");
                  inputElems.forEach((input) => {
                    input.value = "";
                  });
                  localStorage.removeItem("luxuriaTemp"); */
                }
                /* const transaction =
                  result?.paypal?.purchase_units?.[0]?.payments
                    ?.captures?.[0] ||
                  result?.paypal?.purchase_units?.[0]?.payments
                    ?.authorizations?.[0]; */
                //26. Show a result message to the user for successful transaction *optional
                //can use the provided HTML but can create own alert or modal to show the result message
                /* resultMessage(
                        `Transaction ${transaction.status}: ${transaction.id}<br>
                      <br>Thank you for trying our service!<br>`,
                      ); */
                /* console.log(
                        "Capture result",
                        result.paypal,
                        JSON.stringify(result, null, 2),
                      ); */
              }
            } catch (error) {
              console.error(error);
              /* resultMessage(
                      `Sorry, your transaction could not be processed...<br><br>${error}`,
                    ); */
              console.log(
                "PayPal checkout error:",
                JSON.stringify(error, null, 2),
              );
            }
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
  }, [dataParams, SERVER_URL, formDataRef, selectedLanguage]);
  return <div ref={paypalRef} id="paypal-button-container"></div>;
}

export default PaypalButton;
