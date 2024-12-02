import React, { Fragment, useEffect, useState } from "react";
import {
  CardNumberElement,
  CardCvcElement,
  CardExpiryElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  saveTransactionAsync,
  secretKeyAsync,
} from "../../features/actions/auth";
import {
  VisaCardIcon,
  americanExpressCardIcon,
  mastcardIcon,
} from "../../assets/codSVG/AllSVG";
import Loader from "../../components/Loader";

// import { getData } from "country-list";

// const countryList = getData();

const cardStyle = {
  style: {
    base: {
      color: "#1f2937",
      fontSize: "16px",
      paddingY: "10px",
      "::placeholder": {
        color: "#9ca3af",
      },
    },
    invalid: {
      color: "#ef4444",
    },
  },
};

const Payment = ({ price, plan }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { stripeKey, saveTransactions, authLoading } = useSelector((state) => state.auth);
  const [paymentId, setPaymentId] = useState({});
  const [billingDetails, setbillingDetails] = useState({
    address: {
      line1: "",
      city: "",
      state: "",
      country: "",
      postal_code: "",
    },
    name: "jhone",
    email: "",
    phone: "shippingAddress?.phone",
  });

  const [billingDetailsError, setbillingDetailsError] = useState({
    address: {
      line1: "",
      city: "",
      state: "",
      country: "",
      postal_code: "",
    },
    name: "jhone",
    email: "",
    phone: "shippingAddress?.phone",
  });

  const [step, setStep] = useState(1);

  const handleNextStep = () => {
    const { address, name, email, phone } = billingDetails;

    // const errors = {
    //   address: {

    //     city: address.city ? "" : "City is required",
    //     state: address.state ? "" : "State is required",
    //     country: address.country ? "" : "Country code is required",
    //     postal_code: address.postal_code ? "" : "Postal code is required",
    //     line1: address.line1 ? "" : "Address is required",

    //   },
    //   name: name ? "" : "Name is required",
    //   email: email ? "" : "Email is required",
    //   phone: phone ? "" : "Phone number is required",
    // };

    const errors = {
      address: {
        line1: address.line1 ? "" : "Address is required",
        city: address.city
          ? /^[a-zA-Z\s]*$/.test(address.city)
            ? ""
            : "Invalid city name(numbers are not allowed)"
          : "City is required",
        state: address.state
          ? /^[a-zA-Z\s]*$/.test(address.state)
            ? ""
            : "Invalid state name(numbers are not allowed)"
          : "State is required",
          country: address.country
          ? /^[A-Z]{2,3}$/.test(address.country)
            ? "" 
            : "Invalid country code (valid example: IN, USA)"
          : "Country code is required",        
        postal_code: address.postal_code
          ? /^[0-9]*$/.test(address.postal_code)
            ? "" 
            : "Invalid postal code" 
          : "Postal code is required",
      },
      name: name ? "" : "Name is required",
      email: email ? "" : "Email is required",
      phone: phone ? "" : "Phone number is required",
    };


    setbillingDetailsError(errors);

    const hasErrors = Object.values(errors).some(
      (error) =>
        typeof error === "string"
          ? error
          : Object.values(error).some((fieldError) => fieldError) // for nested fields like `address`
    );

    // If no errors, proceed to the next step
    if (!hasErrors) {
      setStep(step + 1);
    }
  };

  const handlePreviousStep = () => setStep(step - 1);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      let payload = { amount: price, email: billingDetails.email };
      dispatch(secretKeyAsync(payload));
    } catch (error) {
      console.error("Error dispatching secret key:", error);
    }
  };

  useEffect(() => {
    if (stripeKey) {
      ConfirmPayment();
    }
  }, [stripeKey]);

  const ConfirmPayment = async () => {
    const client_secret = stripeKey?.client_secret;

    if (client_secret && stripe && elements) {
      try {
        const result = await stripe.confirmCardPayment(client_secret, {
          payment_method: {
            card: elements.getElement(CardNumberElement),
            billing_details: billingDetails,
          },
        });
        if (result?.paymentIntent?.status === "succeeded") {
          let payload = {
            status: result.paymentIntent.status,
            amount: price,
            session_id: result.paymentIntent.id,
            email: billingDetails.email,
            startDate: "2024-10-24 11:09:17",
            endDate: "2024-10-24 11:09:17",
            plan:plan
          };
          dispatch(saveTransactionAsync(payload));
        } else {
          console.error("Payment failed:", result?.error?.message);
        }
      } catch (error) {
        console.error("Error confirming payment:", error);
      }
    }
  };

  const handleChangeCardNumber = (event) => {
    if (event.error) {
      setCardError(event.error.message);
    } else {
      setCardError("");
    }
  };



  const inputHandler = (fieldPath) => (e) => {
    setbillingDetails((prevDetails) => {
      const keys = fieldPath.split(".");
      const newDetails = { ...prevDetails };

      let current = newDetails;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]] = { ...current[keys[i]] };
      }

      current[keys[keys.length - 1]] = e.target.value;
      return newDetails;
    });
  };

  return (
    <Fragment>
      {authLoading ? <Loader /> : ""}
      <div className="paymentContainer mt-4">
        {step === 1 && (
          <div className="billingForm">
            <h2 className="text-2xl font-bold mb-4">Billing Address</h2>
            <div className="relative mb-6">
              <label
                htmlFor="input-group-1"
                className="text-lg font-medium mt-5"
              >
                Your Email
              </label>
              <input
                type="text"
                id="input-group-1"
                className="card-element"
                placeholder="Enter your Email"
                value={billingDetails.email}
                error={billingDetailsError.email}
                onChange={inputHandler("email")}
              />
              {billingDetailsError.email && (
                <span className="error">{billingDetailsError.email}</span>
              )}
              {/* {showErrorEmail} */}
            </div>
            {/* Address */}
            <div className="relative mb-6">
              <label
                htmlFor="billing-address"
                className="text-lg font-medium mt-5"
              >
                Address
              </label>
              <input
                type="text"
                id="billing-address"
                className="card-element"
                placeholder="Enter your Address"
                value={billingDetails.address.line1}
                error={billingDetailsError.address.line1}
                onChange={inputHandler("address.line1")}
              />
              {billingDetailsError.address.line1 && (
                <span className="error">
                  {billingDetailsError.address.line1}
                </span>
              )}
            </div>
            {/* city name */}
            <div className="relative mb-6">
              <label
                htmlFor="billing-address"
                className="text-lg font-medium mt-5"
              >
                City
              </label>
              <input
                type="text"
                id="billing-address"
                className="card-element"
                placeholder="Enter your City"
                value={billingDetails.address.city}
                error={billingDetailsError.address.city}
                onChange={inputHandler("address.city")}
              />
              {billingDetailsError.address.city && (
                <span className="error">
                  {billingDetailsError.address.city}
                </span>
              )}
            </div>
            {/* State */}
            <div className="relative mb-6">
              <label
                htmlFor="billing-city"
                className="text-lg font-medium mt-5"
              >
                State
              </label>
              <input
                type="text"
                id="billing-city"
                className="card-element"
                placeholder="Enter your State"
                value={billingDetails.address.state}
                error={billingDetailsError.address.state}
                onChange={inputHandler("address.state")}
              />
              {billingDetailsError.address.state && (
                <span className="error">
                  {billingDetailsError.address.state}
                </span>
              )}
            </div>

            {/* country */}
            <div className="relative mb-6">
              <label
                htmlFor="billing-city"
                className="text-lg font-medium mt-5"
              >
                Country code
              </label>
              <input
                type="text"
                id="billing-city"
                className="card-element"
                placeholder="Enter your country"
                value={billingDetails.address.country}
                error={billingDetailsError.address.country}
                onChange={inputHandler("address.country")}
              />
              {/* <select
                id="billing-city"
                className="card-element"
                value={billingDetails.address.country}
                error={billingDetailsError.address.country}
                onChange={inputHandler("address.country")}
              >
                <option value="">Select your country</option>
                {countryList.map((country) => (
                  <option key={country.code} value={country.code}>
                     {country.code} - {country.name}
                  </option>

                ))}

              </select> */}
              {billingDetailsError.address.country && (
                <span className="error">
                  {billingDetailsError.address.country}
                </span>
              )}
            </div>

            {/* zip code  */}
            <div className="relative mb-6">
              <label
                htmlFor="billing-city"
                className="text-lg font-medium mt-5"
              >
                Zip code
              </label>
              <input
                type="text"
                id="billing-city"
                className="card-element"
                placeholder="Enter your  Zip Code "
                value={billingDetails.address.postal_code}
                error={billingDetailsError.address.postal_code}
                onChange={inputHandler("address.postal_code")}
              />
              {billingDetailsError.address.postal_code && (
                <span className="error">
                  {billingDetailsError.address.postal_code}
                </span>
              )}
            </div>

            <button
              onClick={handleNextStep}
              className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-2 rounded-lg mt-4"
            >
              Next
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex justify-between">
              <div className="font-normal text-lg">Payment Method</div>
              <div className="flex mr-5">
                <span className="mx-4">{mastcardIcon}</span>
                <span className="mx-4">{VisaCardIcon}</span>
                <span className="mx-4">{americanExpressCardIcon}</span>
              </div>
            </div>
            <form className="paymentForm" onSubmit={submitHandler}>
              <h2 className="text-2xl font-bold mb-4">Payment Information</h2>
              <div className="mb-4">
                <h4 className="text-lg font-medium mt-5">Card number</h4>
                <CardNumberElement
                  options={cardStyle}
                  className="paymentInput card-element py-3"
                  onChange={handleChangeCardNumber}
                />
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-medium mt-5">Expiration date</h4>
                <CardExpiryElement
                  options={cardStyle}
                  className="paymentInput card-element py-3"
                />
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-medium mt-5">CVC</h4>
                <CardCvcElement
                  options={cardStyle}
                  className="paymentInput card-element py-3"
                />
              </div>
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={handlePreviousStep}
                  className="bg-gray-500 font-bold text-white px-6 py-2 rounded-lg mt-4"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-2 rounded-lg mt-4"
                >
                  Pay ${price}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default Payment;
