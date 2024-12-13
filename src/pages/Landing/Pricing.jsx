import React, { useEffect, useState } from "react";
import Header from "../../widgets/layouts/Header";
import normalPain from "../../assets/normalPain.svg";
import advancePain from "../../assets/advancePain.svg";
import InnovationSection from "../../widgets/layouts/InnovationSection";
import Footer from "../../widgets/layouts/Footer";
// import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../../widgets/layouts/CheckoutForm";
import { Dialog } from "@material-tailwind/react";
import {
  VisaCardIcon,
  americanExpressCardIcon,
  crossIcon,
  mastcardIcon,
} from "../../assets/codSVG/AllSVG";
import { useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';


// const STRIPE_SECRET_KEY =
//   "sk_test_51OOwdlSE17r0QKkUELrK8x4EPoRyucQKvMyUdV88NejslzX6neO3laADDJSwoQCR1CwiE3X6KpDKCnPCwU7aXiWS00pfgklJYb";
// const STRIPE_PUBLISHABLE_KEY =
//   "pk_test_51OOwdlSE17r0QKkUg0Z5G0t6hMhxFhbDIL1ALHzJ53HvmS7Vdlbbw9r18CQOjzoKylH5QJ6jufRfbirbYqxz2yWg00uR1PE7gV";
// const stripePromise = loadStripe(
//   "pk_test_51OOwdlSE17r0QKkUg0Z5G0t6hMhxFhbDIL1ALHzJ53HvmS7Vdlbbw9r18CQOjzoKylH5QJ6jufRfbirbYqxz2yWg00uR1PE7gV"
// );

export default function Pricing() {
  const { saveTransactions } = useSelector((state) => state.auth);
  const navigate =  useNavigate()
  const [isHovered, setIsHovered] = useState({});
  const [paymentDetail, setPaymentDetail] = useState("");
  const [subscriptionId, setSubscriptionId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [size, setSize] = React.useState(null);
  const [payingPrice, setPayingPrice] = useState(0);
  const [planName, setplanName] = useState("");

  // const handleOpen = (value, price, planName) => {
  //   setPayingPrice(price);
  //   setplanName(planName)
  //   setSize(value);
  // };

  const handleMouseEnter = (index) => {
    setIsHovered(index);
  };

  const handleMouseLeave = () => {
    setIsHovered({});
  };

  const plans = [
    {
      id: "01",
      price: 10,
      planName: "Starter Plan",
      details: [
        "Ideal for startups and small businesses with up to 2,000 API calls per month.",
        "Get started with accurate screen damage detection without breaking the bank.",
      ],
      image: (
        <svg
          width="92"
          height="92"
          viewBox="0 0 92 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M91.9753 17.1495C91.9814 17.1127 91.9922 17.076 91.9952 17.0392C92.006 16.9258 91.9937 16.811 91.9799 16.6961C91.9769 16.667 91.9814 16.6394 91.9769 16.6103C91.9493 16.4587 91.8987 16.3101 91.8237 16.1676C91.8114 16.1431 91.7946 16.1201 91.7808 16.0956C91.7777 16.0926 91.7777 16.088 91.7762 16.0834C91.7747 16.0803 91.7701 16.0788 91.7685 16.0742C91.7578 16.0573 91.7486 16.039 91.7379 16.0236C91.6429 15.8843 91.528 15.7694 91.3994 15.6713C91.3703 15.6499 91.3366 15.6376 91.3059 15.6177C91.1926 15.5427 91.0731 15.4814 90.9445 15.44C90.8878 15.4217 90.8311 15.4125 90.7729 15.4018C90.6611 15.3788 90.5493 15.3681 90.4328 15.3711C90.3716 15.3726 90.3134 15.3757 90.2521 15.3849C90.2123 15.391 90.174 15.3849 90.1342 15.3941L1.22216 33.769C0.589548 33.9007 0.105515 34.4138 0.0151413 35.0541C-0.075232 35.6944 0.244904 36.3224 0.816247 36.6242L26.2923 50.0622L30.7604 74.8566C30.7574 74.875 30.762 74.8949 30.7604 74.9133C30.7451 75.0359 30.7436 75.1553 30.7589 75.2763C30.7666 75.3376 30.7742 75.3958 30.7895 75.4556C30.8248 75.6011 30.8814 75.7374 30.958 75.8661C30.9734 75.8906 30.9734 75.9197 30.9902 75.9442C30.9948 75.9519 31.0025 75.958 31.0086 75.9641C31.0285 75.9932 31.0561 76.0162 31.079 76.0453C31.151 76.1341 31.2261 76.2153 31.3119 76.2842C31.3257 76.295 31.3348 76.3118 31.3502 76.3225C31.3731 76.3394 31.3992 76.344 31.4222 76.3593C31.5156 76.4206 31.6121 76.4711 31.7147 76.5109C31.7561 76.5263 31.7944 76.5446 31.8373 76.5569C31.9751 76.5967 32.1176 76.6243 32.2616 76.6243H32.2662C32.2723 76.6243 32.2784 76.6212 32.2845 76.6212C32.3106 76.6228 32.3366 76.6243 32.3627 76.6243C32.7869 76.6243 33.1699 76.4343 33.4533 76.1418L50.4235 64.8283L68.1918 76.3777C68.443 76.54 68.7341 76.6243 69.0266 76.6243C69.1875 76.6243 69.3514 76.5982 69.5091 76.5462C69.9503 76.3991 70.3026 76.0591 70.4634 75.621L91.9018 17.4313C91.9217 17.3792 91.9386 17.3256 91.9523 17.2705C91.9585 17.2475 91.96 17.2245 91.9646 17.2031C91.9692 17.1862 91.9723 17.1679 91.9753 17.1495ZM74.2346 26.9266L37.4833 53.9483C37.4236 53.9927 37.3761 54.0478 37.324 54.0999C37.3041 54.1183 37.2842 54.1336 37.2673 54.1535C37.2351 54.1887 37.206 54.224 37.1769 54.2623C37.1494 54.299 37.1279 54.3373 37.1034 54.3756C37.0467 54.4675 36.9993 54.5625 36.9625 54.6636C36.9548 54.6835 36.9426 54.6988 36.9365 54.7187C36.9349 54.7248 36.9288 54.7279 36.9273 54.734L32.715 68.4233L29.3773 49.9029L74.2346 26.9266ZM35.0892 71.3704L39.2647 57.5785L45.7655 61.8046L47.625 63.0132L41.3081 67.2239L35.0892 71.3704ZM79.7182 20.6756L27.6801 47.3296L6.02113 35.9058L79.7182 20.6756ZM68.2531 72.7643L44.6565 57.4284L41.0829 55.1047L87.2713 21.1428L68.2531 72.7643Z"
            fill={isHovered == 0 ? "white" : "url(#paint0_linear_162_1790)"}
          />
          <defs>
            <linearGradient
              id="paint0_linear_162_1790"
              x1="0"
              y1="45.9974"
              x2="91.9993"
              y2="45.9974"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.0726883" stop-color="#0A56BA" />
              <stop offset="1" stop-color="#FF8F3F" />
            </linearGradient>
          </defs>
        </svg>
      ),
    },
    {
      id: "02",
      price: 20,
      planName: "Business Plan",
      details: [
        "Ideal for growing businesses with up to 5,000 API calls per month.",
        "Comprehensive detection for all screen damages at a reduced rate.",
      ],
      image: (
        <svg
          width="92"
          height="92"
          viewBox="0 0 92 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_162_1829)">
            <path
              d="M1.55464 62.2239L15.3822 69.1437C14.5156 70.7223 13.7649 72.3618 13.1359 74.0491C12.9279 74.6153 12.8594 75.2233 12.9364 75.8216C13.0133 76.4199 13.2334 76.9908 13.5779 77.4859C13.9225 77.9811 14.3813 78.3859 14.9156 78.6661C15.4499 78.9464 16.0439 79.0937 16.6472 79.0956C17.0953 79.0945 17.5398 79.0162 17.9613 78.8641C19.6444 78.236 21.2797 77.4865 22.8541 76.6214L29.7725 90.4533C29.9737 90.8506 30.2659 91.1947 30.6253 91.4577C30.9848 91.7206 31.4014 91.8949 31.841 91.9663C31.9862 91.9882 32.1327 91.9994 32.2795 92C33.0276 91.997 33.7442 91.6983 34.2729 91.1691L36.188 89.256C36.4847 88.9565 36.7114 88.5949 36.8517 88.1973C36.9919 87.7997 37.0423 87.376 36.9991 86.9566L34.9077 68.181C37.5941 65.9337 40.5212 63.2756 43.7044 60.0855L54.45 49.3425L74.0153 84.1176C74.2592 84.553 74.601 84.9257 75.0137 85.2064C75.4265 85.4871 75.8988 85.668 76.3935 85.7348C76.5424 85.7543 76.6925 85.7641 76.8428 85.764C77.2663 85.7645 77.6858 85.6811 78.0769 85.5184C78.468 85.3558 78.823 85.1173 79.1213 84.8166L81.6881 82.2489C82.0731 81.866 82.3549 81.392 82.5075 80.871C82.66 80.35 82.6783 79.7988 82.5605 79.2688L79.9079 67.1892L84.7532 62.345C85.6774 61.4183 86.1963 60.1631 86.1963 58.8545C86.1963 57.5459 85.6774 56.2907 84.7532 55.364L83.5495 54.1637C82.6877 53.3069 81.5394 52.7991 80.3256 52.738C79.1117 52.6768 77.9182 53.0667 76.9746 53.8326L76.0101 49.4361L79.9416 45.5056C80.8658 44.5789 81.3847 43.3236 81.3847 42.015C81.3847 40.7064 80.8658 39.4512 79.9416 38.5245L78.738 37.3242C78.0173 36.6077 77.0927 36.1315 76.0908 35.9608C75.0888 35.7901 74.0586 35.9333 73.1413 36.3707L72.1124 31.6845L81.1039 22.6952C88.838 14.963 94.6417 5.10768 90.7639 1.23391C86.8861 -2.63986 77.0344 3.16543 69.2972 10.8915L60.315 19.8899L55.6276 18.8629C56.0649 17.9458 56.2081 16.916 56.0376 15.9145C55.8672 14.9129 55.3914 13.9885 54.6754 13.2676L53.4717 12.0642C52.5454 11.1396 51.29 10.6203 49.9811 10.6203C48.6722 10.6203 47.4167 11.1396 46.4905 12.0642L42.5605 15.9947L38.1614 15.0305C38.9271 14.087 39.3169 12.8938 39.2557 11.6804C39.1946 10.4669 38.6869 9.31894 37.8302 8.45718L36.6265 7.25381C35.6997 6.33034 34.4445 5.81181 33.1359 5.81181C31.8274 5.81181 30.5721 6.33034 29.6453 7.25381L24.7999 12.0979L12.7173 9.44593C12.1874 9.3275 11.6362 9.3454 11.1151 9.49795C10.5941 9.6505 10.1203 9.93271 9.73803 10.3182L7.1697 12.8843C6.81689 13.2374 6.55054 13.6673 6.39149 14.1404C6.23243 14.6134 6.18498 15.1168 6.25283 15.6113C6.32068 16.1057 6.502 16.5778 6.78262 16.9905C7.06324 17.4033 7.43554 17.7456 7.87043 17.9906L42.651 37.548L31.9054 48.2955C28.7222 51.478 26.0573 54.4044 23.8094 57.0886L5.01843 54.9853C4.60222 54.9457 4.18239 54.9988 3.78918 55.1409C3.39598 55.283 3.03919 55.5105 2.7445 55.807L0.830904 57.7125C0.514053 58.0271 0.276659 58.4126 0.138349 58.8371C3.85796e-05 59.2616 -0.0352147 59.7129 0.0355033 60.1538C0.106221 60.5946 0.280879 61.0123 0.545037 61.3722C0.809195 61.7322 1.15527 62.0242 1.55464 62.2239ZM33.9447 87.1559L32.3531 88.7456L25.5099 75.0655C27.7796 73.6509 29.9718 72.1158 32.0771 70.4666L33.9447 87.1559ZM78.738 56.3313C79.0889 55.9815 79.5642 55.7852 80.0597 55.7852C80.5552 55.7852 81.0305 55.9815 81.3814 56.3313L82.5851 57.5316C82.935 57.8827 83.1315 58.3581 83.1315 58.8537C83.1315 59.3494 82.935 59.8248 82.5851 60.1759L79.1274 63.6327L77.7474 57.3246L78.738 56.3313ZM73.9248 39.4918C74.2756 39.1412 74.7513 38.9443 75.2473 38.9443C75.7433 38.9443 76.219 39.1412 76.5698 39.4918L77.7735 40.6921C78.1227 41.0436 78.3186 41.5189 78.3186 42.0143C78.3186 42.5097 78.1227 42.9849 77.7735 43.3364L75.2297 45.8796L73.8497 39.57L73.9248 39.4918ZM79.5659 79.928C79.5717 79.9554 79.5705 79.9837 79.5625 80.0105C79.5545 80.0373 79.5398 80.0616 79.52 80.0813L76.9531 82.649L76.6879 82.6137L56.7024 47.0906L69.538 34.2583L79.5659 79.928ZM48.6586 14.2303C49.0099 13.8813 49.4851 13.6854 49.9803 13.6854C50.4756 13.6854 50.9507 13.8813 51.302 14.2303L52.5057 15.4336C52.8564 15.7844 53.0534 16.2599 53.0534 16.7558C53.0534 17.2517 52.8564 17.7273 52.5057 18.078L52.426 18.1592L46.1163 16.7796L48.6586 14.2303ZM31.8134 9.41987C32.1646 9.07005 32.6401 8.87363 33.1359 8.87363C33.6317 8.87363 34.1072 9.07005 34.4584 9.41987L35.6621 10.6232C36.0119 10.9741 36.2083 11.4493 36.2083 11.9446C36.2083 12.44 36.0119 12.9152 35.6621 13.266L34.6669 14.2609L28.3557 12.8813L31.8134 9.41987ZM9.37463 15.3156L9.33783 15.0504L11.9062 12.4842C11.925 12.4632 11.9493 12.4478 11.9763 12.4397C12.0034 12.4315 12.0322 12.4311 12.0595 12.4383L57.739 22.4638L44.9035 35.2961L9.37463 15.3156ZM34.0735 50.4585L71.473 13.0698C78.2319 6.31258 84.6597 3.04586 87.4319 3.04586C87.8535 3.0085 88.273 3.13783 88.6003 3.4061C90.0861 4.89153 86.9873 12.4781 78.9404 20.5292L41.5424 57.9179C29.104 70.3563 20.7765 74.5657 16.9263 75.9653C16.8014 76.0162 16.6642 76.0293 16.5319 76.003C16.3996 75.9767 16.2779 75.912 16.1821 75.8172C16.0862 75.7223 16.0203 75.6013 15.9926 75.4693C15.9649 75.3373 15.9766 75.2001 16.0262 75.0747C17.4246 71.2193 21.6367 62.8923 34.0735 50.4585ZM4.83137 58.0482L21.5263 59.9153C19.8763 62.0193 18.3408 64.2105 16.9263 66.4794L3.23977 59.6394L4.83137 58.0482Z"
              fill={isHovered == 1 ? "white" : "url(#paint0_linear_162_1829)"}
            />
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_162_1829"
              x1="0"
              y1="46"
              x2="92"
              y2="46"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.0726883" stop-color="#0A56BA" />
              <stop offset="1" stop-color="#FF8F3F" />
            </linearGradient>
            <clipPath id="clip0_162_1829">
              <rect width="92" height="92" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
    },
    {
      id: "03",
      price: 30,
      planName: "Enterprise Plan",
      details: [
        "Perfect for large enterprises with unlimited API calls per month.",
        "Full access to advanced detection and reporting features.",
      ],
      image: (
        <svg
          width="114"
          height="114"
          viewBox="0 0 114 114"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M36.44 55.5196C35.5694 56.3876 35.5694 57.7975 36.44 58.6681C37.3106 59.5361 38.7196 59.5361 39.5885 58.6681C40.4592 57.7975 40.4592 56.3876 39.5885 55.5196C38.7196 54.649 37.3106 54.649 36.44 55.5196Z"
            fill={isHovered == 2 ? "white" : "url(#paint0_linear_162_1829)"}
          />
          <path
            d="M46.2221 96.0239L51.8381 86.6619L55.3319 90.1557C55.4859 90.3096 55.6563 90.434 55.8372 90.5331L57.8533 104.641C58.1143 106.465 60.3426 107.188 61.6315 105.9L80.5243 87.0072C80.8818 86.6497 81.1062 86.1818 81.1627 85.6791L83.4389 65.2008L96.0303 52.6068C101.559 47.0778 105.962 39.3466 109.117 29.628C113.619 15.7598 113.986 2.82576 113.999 2.2813C114.014 1.67247 113.779 1.08365 113.348 0.652255C112.917 0.220858 112.332 -0.015714 111.719 0.000811265C111.175 0.0147273 98.2412 0.380892 84.3721 4.88272C74.6535 8.03818 66.9222 12.4417 61.3932 17.9707L48.8027 30.5612L28.3209 32.8374C27.8182 32.893 27.3502 33.1183 26.9928 33.4758L8.10001 52.3685C7.50336 52.9651 7.29549 53.8471 7.5625 54.6464C7.82864 55.4465 8.52445 56.0275 9.35941 56.1467L23.4668 58.1628C23.7408 58.6629 23.7642 58.5437 27.3381 62.1619L17.976 67.777C17.3881 68.1301 16.9958 68.7337 16.9123 69.4147C16.828 70.0949 17.0628 70.7768 17.5473 71.2612L42.7388 96.4527C43.7572 97.4711 45.4733 97.272 46.2221 96.0239ZM61.6315 99.602L60.0564 88.5806L78.3978 70.241L76.8226 84.411L61.6315 99.602ZM105.939 24.7322L89.2679 8.06079C97.7724 5.69942 105.604 4.87141 109.41 4.59049C109.13 8.39651 108.301 16.2286 105.939 24.7322ZM64.5417 21.1192C69.3271 16.3339 76.0268 12.4469 84.4608 9.55154L104.449 29.5393C101.553 37.9733 97.6663 44.6729 92.8809 49.4583L63.2058 79.1333L45.8881 61.8157C45.0184 60.9468 43.6085 60.9468 42.7388 61.8157C41.869 62.6855 41.869 64.0953 42.7388 64.9651L60.0564 82.2827L56.907 85.4329L28.5679 57.0938L64.5417 21.1192ZM29.589 37.1774L43.7616 35.6023L25.4194 53.9436L14.3979 52.3685L29.589 37.1774ZM30.584 65.4078L48.5922 83.416L43.8712 91.2872L22.7136 70.1297L30.584 65.4078Z"
            fill={isHovered == 2 ? "white" : "url(#paint0_linear_162_1829)"}
          />
          <path
            d="M3.80082 113.348L26.9928 90.1557C27.8625 89.2868 27.8625 87.8769 26.9928 87.0072C26.123 86.1374 24.714 86.1374 23.8443 87.0072L0.652314 110.199C-0.217438 111.069 -0.217438 112.479 0.652314 113.348C1.52207 114.217 2.93107 114.217 3.80082 113.348Z"
            fill={isHovered == 2 ? "white" : "url(#paint0_linear_162_1829)"}
          />
          <path
            d="M33.2924 93.3042C32.4226 92.4344 31.0128 92.4344 30.143 93.3042L16.3966 107.051C15.5268 107.92 15.5268 109.33 16.3966 110.2C17.2663 111.069 18.6753 111.069 19.5451 110.2L33.2924 96.4527C34.1613 95.5829 34.1613 94.173 33.2924 93.3042Z"
            fill={isHovered == 2 ? "white" : "url(#paint0_linear_162_1829)"}
          />
          <path
            d="M17.5473 80.7085L3.80082 94.4548C2.93107 95.3246 2.93107 96.7345 3.80082 97.6042C4.67057 98.4731 6.07957 98.4731 6.94933 97.6042L20.6966 83.8569C21.5655 82.9881 21.5655 81.5782 20.6966 80.7085C19.8269 79.8387 18.417 79.8387 17.5473 80.7085Z"
            fill={isHovered == 2 ? "white" : "url(#paint0_linear_162_1829)"}
          />
          <path
            d="M81.8602 51.0334C87.0675 45.8254 87.0675 37.3505 81.8594 32.1398C76.6496 26.9326 68.1747 26.9335 62.9666 32.1407C57.7481 37.3601 57.7429 45.8123 62.9666 51.0334C68.186 56.2545 76.6374 56.2554 81.8602 51.0334ZM66.116 35.2892C69.5872 31.818 75.2379 31.818 78.7109 35.2892C82.1821 38.7621 82.1829 44.4129 78.7109 47.8841C75.2301 51.3648 69.5967 51.3674 66.116 47.8841C62.6352 44.4051 62.6335 38.7708 66.116 35.2892Z"
            fill={isHovered == 2 ? "white" : "url(#paint0_linear_162_1829)"}
          />
        </svg>
      ),
    },
  ];

  const PlanCard = ({ id, price, planName, details, image, index }) => (
    <div
      className="flex flex-col flex-grow mt-8 overflow-hidden bg-white group 
    hover:bg-[#014933] text-green-c hover:text-white rounded-lg shadow-lg"
      onMouseEnter={() => {
        handleMouseEnter(index);
      }}
      onMouseLeave={() => {
        handleMouseLeave(index);
      }}
    >
      <div className="flex justify-between items-center p-10">
        <div>{image}</div>
        <div
          className={
            isHovered == index
              ? "text-white plan-white  font-2xl"
              : "plan-gradient font-2xl"
          }
        >
          {id}
        </div>
      </div>

      <div className="px-10">
        <h2 className="text-xl font-semibold mb-2"></h2>
        <p className="text-3xl font-bold mb-4 custom-gradient-text">
          <span
            className={
              isHovered == index ? "text-white" : "custom-gradient-text"
            }
          >
            ${price}{" "}
          </span>
          <span
            className={
              isHovered == index
                ? "text-white text-sm"
                : "text-sm text-[#8A8A8A]"
            }
          >
            /per API call
          </span>
        </p>
        <p
          className={
            isHovered == index
              ? "text-white text-3xl font-bold mb-4"
              : "text-3xl font-bold mb-4 custom-gradient-text"
          }
        >
          {planName}
        </p>
      </div>

      <div className="p-10">
        <ul>
          {details.map((detail, ind) => (
            <li key={ind} className="mb-2 flex gap-3">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M22.2 12C22.2 6.3667 17.6333 1.8 12 1.8C6.3667 1.8 1.8 6.3667 1.8 12C1.8 17.6333 6.3667 22.2 12 22.2C17.6333 22.2 22.2 17.6333 22.2 12ZM24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24C18.6274 24 24 18.6274 24 12Z"
                  fill={isHovered == index ? "white" : "#014933"}
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M16.7699 8.00344C17.1546 8.3182 17.2114 8.88521 16.8966 9.26992L11.4966 15.8699C11.1842 16.2516 10.6229 16.3109 10.2378 16.0028L7.23778 13.6028C6.84964 13.2923 6.78671 12.7259 7.09722 12.3378C7.40773 11.9496 7.97408 11.8867 8.36222 12.1972L10.6672 14.0411L15.5034 8.13008C15.8182 7.74539 16.3852 7.68869 16.7699 8.00344Z"
                  fill={isHovered == index ? "white" : "#014933"}
                />
              </svg>{" "}
              {detail}
            </li>
          ))}
        </ul>
      </div>
      <div className="px-10 pb-10">
        <button
          className={
            isHovered == index
              ? "custom-gradient-background font-bold text-white px-6 py-2 rounded-lg   mt-4  group-hover:bg-white group-hover:text-white"
              : " font-bold text-white px-6 py-2 rounded-lg mt-4 bg-greem-c  group-hover:bg-white group-hover:text-white "
          }

          onClick={() => {
            navigate('/labai/auth/sign-up'); // redirect to sign-up page
          }}
  
          // onClick={() => {
          //   handleOpen("sm", price, planName);
          // }}
        >
          Choose Plan
        </button>
      </div>
    </div>
  );


  // useEffect(() => {
  //   if (Object.keys(saveTransactions).length > 0) {
  //     console.log(saveTransactions, "saveTransactions");
  //     setSize(null);
  //   }
  // }, [saveTransactions]);

  return (
    <>
      <div className="h-96 bg-cover bg-center bg-pricing-image  text-white mb-10">
        <Header />

        <div className="text-center p-6 align-middle mt-10	">
          <h1 className="text-4xl font-bold mb-4">Plan and Pricing</h1>
          <p className="text-lg">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
        </div>
      </div>

      <div class=" grid grid-cols-3 gap-1 grid-flow-col mx-auto p-4 w-3/4 my-8">
        {plans.map((plan, index) => (
          <PlanCard key={plan.id} {...plan} index={index} />
        ))}
      </div>
      <div className="mt-10">
        <InnovationSection />
      </div>

      {/* <Dialog
        open={
          size === "xs" ||
          size === "sm" ||
          size === "md" ||
          size === "lg" ||
          size === "xl" ||
          size === "xxl"
        }
        size={size || "sm"}
        // handler={handleOpen}
      >
        <div className="p-5 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between border-b-2 border-[#E5E5EF] mb-5">
            <h5 className="text-greem-c text-2xl font-bold mb-2">
              Payment Method
            </h5>
            <span className="cursor-pointer	" onClick={() => handleOpen(null)}>
              {crossIcon}
            </span>
          </div>
          {stripePromise && (
            <Elements
              stripe={stripePromise}
              options={
                "sk_test_51PsLnyCAOs3IvaPOM94dIlM1RWSYL7DZzacUEMDsYwZSHrjZ8CIqrixjckneUFx6hR8WpqDscMFOluPU6bPtC0r8009wPwiOGp"
              }
            >
              <CheckoutForm
                price={payingPrice}
                plan={planName}
              />
            </Elements>
          )}
          <div className="grid grid-cols-2 divide-y divide-[#E5E5EF]"></div>
        </div>
      </Dialog> */}

      <Footer />
    </>
  );
}
