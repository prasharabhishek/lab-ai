import React, { useEffect, useState } from "react";
import { Logo, loginLogoIcon } from "../../assets/codSVG/AllSVG";
import { useDispatch, useSelector } from "react-redux";
import { loginAsync, registerAsync } from "../../features/actions/auth";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
export default function SignIn() {
  const dispatch = useDispatch();
  const { name } = useParams();
  const navigate = useNavigate();
  const { login } = useSelector((state) => state.auth);

  console.log(name, "name");
  const [values, setValues] = useState({
    companyName: name,
    email: "",
    password: "",
  });


  console.log(values, "values");
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const [submit, setSubmit] = useState(false);

  const inputHandler = (fieldName) => {
    return (e) => {
      setValues({ ...values, [fieldName]: e.target.value });
    };
  };


  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const validateForm = () => {
    const newErrors = {};
    const checkEmail = /\S+@\S+\.\S+/;

    // Validate email
    if (!values.email) {
      newErrors.email = "Email is required";
    } else if (!checkEmail.test(values.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!values.password) {
      newErrors.password = "password is required";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors(validateForm(values));
    setSubmit(true);
  };

  useEffect(() => {
    if (submit) {
      if (Object.keys(errors).length == 0) {
        let formData = new FormData(); // Resetting the formData
        console.log(values, "valuessadas");
        Object.keys(values).forEach((key) => {
          formData.append(key, values[key]);
        });

        dispatch(loginAsync(formData));
      }
      setSubmit(false);
    }
  }, [submit]);

  useEffect(() => {
    if (login.statusCode == 200) {
      localStorage.setItem("token", login.token);
      navigate("/labai/vendor");
    }
  }, [login]);

  return (
    <div className="grid grid-cols-12 border-r-2 p-20 h-screen	 bg-cover bg-grey bg-center bg-login text-white ">
      <div className="col-span-7 text-black  border-[#056B4F] border-t border-l border-b border-r-0 ">
        <div className="flex flex-col justify-center items-center p-14 bg-cover">
          <div className="text-center text-[#FFFFFF]">
            <h1 className="text-4xl font-bold mb-4 py-20 flex justify-center">
              {loginLogoIcon}
            </h1>
            <h2 className="text-6xl font-normal mt-10 text-[#109C73]">
              Intelligent <span className="font-bold">Diagnostics</span>
            </h2>
            <p className="text-4xl  font-light text-[#109C73] mt-2">
              for Advanced Device Care
            </p>
          </div>
        </div>
      </div>
      <div className=" col-span-5 bg-[#063A33] border-2 border-[#056B4F] border-t border-r border-b border-l-0">
        <div className="flex flex-col justify-center mt-10 p-16">
          <div className="">
            <h3 className="text-xl font-light mb-6 text-[#D9D9D9]">
              Welcome Back
            </h3>
            <p className="font-normal  text-3xl mb-4 text-[#FFFFFF] mb-14">
              Login in to your <strong className="font-bold">Account</strong>{" "}
            </p>

            <form>
              <label
                for="input-group-1"
                class="block mb-2 text-lg font-normal text-[#FFFFFF]"
              >
                Your Email
              </label>
              <div class="relative mb-6">
                <div class="absolute inset-y-0 start-0 flex items-center ps-3.5">
                  <svg
                    width="23"
                    height="28"
                    viewBox="0 0 23 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.3261 13.4877C13.1504 13.4877 14.73 12.8232 16.021 11.5119C17.3115 10.2009 17.9661 8.59683 17.9661 6.74365C17.9661 4.89111 17.3117 3.2868 16.0207 1.97537C14.7298 0.664581 13.1502 0 11.3261 0C9.50148 0 7.92214 0.664581 6.63137 1.97559C5.3406 3.28659 4.68607 4.8909 4.68607 6.74365C4.68607 8.59683 5.3406 10.2011 6.63137 11.5121C7.92256 12.8229 9.50211 13.4877 11.3261 13.4877ZM7.77386 3.13577C8.76429 2.12982 9.92613 1.64084 11.3261 1.64084C12.7258 1.64084 13.8878 2.12982 14.8785 3.13577C15.8689 4.14194 16.3505 5.3222 16.3505 6.74365C16.3505 8.16553 15.8689 9.34558 14.8785 10.3517C13.8878 11.3579 12.7258 11.8469 11.3261 11.8469C9.92655 11.8469 8.76471 11.3577 7.77386 10.3517C6.78323 9.34579 6.30158 8.16553 6.30158 6.74365C6.30158 5.3222 6.78323 4.14194 7.77386 3.13577Z"
                      fill="#D9D9D9"
                    />
                    <path
                      d="M22.9443 21.5306C22.907 20.985 22.8317 20.3899 22.7209 19.7614C22.609 19.1282 22.4649 18.5297 22.2925 17.9826C22.1141 17.4171 21.872 16.8587 21.5723 16.3236C21.2617 15.7682 20.8965 15.2845 20.4868 14.8865C20.0584 14.4702 19.5338 14.1354 18.9272 13.8913C18.3228 13.6484 17.6529 13.5253 16.9363 13.5253C16.6549 13.5253 16.3827 13.6426 15.8571 13.9902C15.5336 14.2044 15.1553 14.4522 14.7329 14.7263C14.3718 14.96 13.8826 15.179 13.2783 15.3772C12.6888 15.571 12.0902 15.6693 11.4992 15.6693C10.9086 15.6693 10.31 15.571 9.72001 15.3772C9.11637 15.1792 8.62695 14.9602 8.26645 14.7265C7.84811 14.455 7.46952 14.2072 7.1412 13.99C6.61602 13.6424 6.34386 13.5251 6.06244 13.5251C5.34565 13.5251 4.67597 13.6484 4.0717 13.8915C3.46554 14.1352 2.94078 14.47 2.51192 14.8867C2.10221 15.2849 1.73708 15.7684 1.42664 16.3236C1.12735 16.8587 0.885052 17.4169 0.706696 17.9828C0.534439 18.5299 0.390365 19.1282 0.278472 19.7614C0.16742 20.389 0.0923332 20.9844 0.0551055 21.5313C0.0185087 22.066 0 22.6225 0 23.1847C0 24.6463 0.457459 25.8296 1.35955 26.7022C2.25049 27.5634 3.42916 28 4.86295 28H18.1371C19.5704 28 20.7491 27.5634 21.6402 26.7022C22.5425 25.8302 23 24.6465 23 23.1845C22.9998 22.6203 22.9811 22.0638 22.9443 21.5306ZM20.5264 25.5134C19.9377 26.0825 19.1561 26.3592 18.1368 26.3592H4.86295C3.8435 26.3592 3.06193 26.0825 2.47343 25.5136C1.89609 24.9554 1.61551 24.1935 1.61551 23.1847C1.61551 22.6601 1.63255 22.142 1.66662 21.6447C1.69986 21.1568 1.76779 20.6208 1.86854 20.0513C1.96802 19.4888 2.09464 18.961 2.24523 18.4831C2.38972 18.0249 2.5868 17.5711 2.8312 17.1341C3.06445 16.7175 3.33283 16.3601 3.62897 16.0721C3.90597 15.8028 4.25511 15.5823 4.6665 15.417C5.04698 15.264 5.47458 15.1803 5.93877 15.1677C5.99535 15.1982 6.09609 15.2565 6.2593 15.3646C6.59141 15.5844 6.9742 15.8352 7.39738 16.1097C7.8744 16.4186 8.48897 16.6976 9.22322 16.9384C9.97387 17.1849 10.7395 17.3101 11.4994 17.3101C12.2593 17.3101 13.0251 17.1849 13.7753 16.9386C14.5102 16.6974 15.1245 16.4186 15.6022 16.1093C16.0353 15.8282 16.4073 15.5847 16.7394 15.3646C16.9026 15.2567 17.0034 15.1982 17.06 15.1677C17.5244 15.1803 17.952 15.264 18.3327 15.417C18.7438 15.5823 19.093 15.803 19.37 16.0721C19.6661 16.3599 19.9345 16.7173 20.1677 17.1343C20.4124 17.5711 20.6096 18.0251 20.7539 18.4829C20.9047 18.9614 21.0316 19.489 21.1308 20.0511C21.2314 20.6217 21.2995 21.1579 21.3327 21.6449V21.6454C21.367 22.1407 21.3843 22.6586 21.3845 23.1847C21.3843 24.1937 21.1037 24.9554 20.5264 25.5134Z"
                      fill="#D9D9D9"
                    />
                  </svg>
                </div>

                <input
                  type="text"
                  id="input-group-1"
                  className="w-full pl-14 py-5 text-xl text-white border border ps-10 p-2.5 bg-transparent border-[#097254] rounded-md"
                  placeholder="Enter your Email"
                  value={values.email}
                  error={errors.email}
                  onChange={inputHandler("email")}
                />
                {errors.email ? (
                  <span className="error">{errors.email}</span>
                ) : null}
              </div>

              <label
                for="input-group-1"
                class="block mb-2 text-lg font-normal text-[#FFFFFF]"
              >
                Your Password
              </label>
              <div class="relative mb-6">
                <div class="absolute inset-y-0 start-0 flex items-center ps-3.5">
                  <svg
                    width="23"
                    height="28"
                    viewBox="0 0 23 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.3261 13.4877C13.1504 13.4877 14.73 12.8232 16.021 11.5119C17.3115 10.2009 17.9661 8.59683 17.9661 6.74365C17.9661 4.89111 17.3117 3.2868 16.0207 1.97537C14.7298 0.664581 13.1502 0 11.3261 0C9.50148 0 7.92214 0.664581 6.63137 1.97559C5.3406 3.28659 4.68607 4.8909 4.68607 6.74365C4.68607 8.59683 5.3406 10.2011 6.63137 11.5121C7.92256 12.8229 9.50211 13.4877 11.3261 13.4877ZM7.77386 3.13577C8.76429 2.12982 9.92613 1.64084 11.3261 1.64084C12.7258 1.64084 13.8878 2.12982 14.8785 3.13577C15.8689 4.14194 16.3505 5.3222 16.3505 6.74365C16.3505 8.16553 15.8689 9.34558 14.8785 10.3517C13.8878 11.3579 12.7258 11.8469 11.3261 11.8469C9.92655 11.8469 8.76471 11.3577 7.77386 10.3517C6.78323 9.34579 6.30158 8.16553 6.30158 6.74365C6.30158 5.3222 6.78323 4.14194 7.77386 3.13577Z"
                      fill="#D9D9D9"
                    />
                    <path
                      d="M22.9443 21.5306C22.907 20.985 22.8317 20.3899 22.7209 19.7614C22.609 19.1282 22.4649 18.5297 22.2925 17.9826C22.1141 17.4171 21.872 16.8587 21.5723 16.3236C21.2617 15.7682 20.8965 15.2845 20.4868 14.8865C20.0584 14.4702 19.5338 14.1354 18.9272 13.8913C18.3228 13.6484 17.6529 13.5253 16.9363 13.5253C16.6549 13.5253 16.3827 13.6426 15.8571 13.9902C15.5336 14.2044 15.1553 14.4522 14.7329 14.7263C14.3718 14.96 13.8826 15.179 13.2783 15.3772C12.6888 15.571 12.0902 15.6693 11.4992 15.6693C10.9086 15.6693 10.31 15.571 9.72001 15.3772C9.11637 15.1792 8.62695 14.9602 8.26645 14.7265C7.84811 14.455 7.46952 14.2072 7.1412 13.99C6.61602 13.6424 6.34386 13.5251 6.06244 13.5251C5.34565 13.5251 4.67597 13.6484 4.0717 13.8915C3.46554 14.1352 2.94078 14.47 2.51192 14.8867C2.10221 15.2849 1.73708 15.7684 1.42664 16.3236C1.12735 16.8587 0.885052 17.4169 0.706696 17.9828C0.534439 18.5299 0.390365 19.1282 0.278472 19.7614C0.16742 20.389 0.0923332 20.9844 0.0551055 21.5313C0.0185087 22.066 0 22.6225 0 23.1847C0 24.6463 0.457459 25.8296 1.35955 26.7022C2.25049 27.5634 3.42916 28 4.86295 28H18.1371C19.5704 28 20.7491 27.5634 21.6402 26.7022C22.5425 25.8302 23 24.6465 23 23.1845C22.9998 22.6203 22.9811 22.0638 22.9443 21.5306ZM20.5264 25.5134C19.9377 26.0825 19.1561 26.3592 18.1368 26.3592H4.86295C3.8435 26.3592 3.06193 26.0825 2.47343 25.5136C1.89609 24.9554 1.61551 24.1935 1.61551 23.1847C1.61551 22.6601 1.63255 22.142 1.66662 21.6447C1.69986 21.1568 1.76779 20.6208 1.86854 20.0513C1.96802 19.4888 2.09464 18.961 2.24523 18.4831C2.38972 18.0249 2.5868 17.5711 2.8312 17.1341C3.06445 16.7175 3.33283 16.3601 3.62897 16.0721C3.90597 15.8028 4.25511 15.5823 4.6665 15.417C5.04698 15.264 5.47458 15.1803 5.93877 15.1677C5.99535 15.1982 6.09609 15.2565 6.2593 15.3646C6.59141 15.5844 6.9742 15.8352 7.39738 16.1097C7.8744 16.4186 8.48897 16.6976 9.22322 16.9384C9.97387 17.1849 10.7395 17.3101 11.4994 17.3101C12.2593 17.3101 13.0251 17.1849 13.7753 16.9386C14.5102 16.6974 15.1245 16.4186 15.6022 16.1093C16.0353 15.8282 16.4073 15.5847 16.7394 15.3646C16.9026 15.2567 17.0034 15.1982 17.06 15.1677C17.5244 15.1803 17.952 15.264 18.3327 15.417C18.7438 15.5823 19.093 15.803 19.37 16.0721C19.6661 16.3599 19.9345 16.7173 20.1677 17.1343C20.4124 17.5711 20.6096 18.0251 20.7539 18.4829C20.9047 18.9614 21.0316 19.489 21.1308 20.0511C21.2314 20.6217 21.2995 21.1579 21.3327 21.6449V21.6454C21.367 22.1407 21.3843 22.6586 21.3845 23.1847C21.3843 24.1937 21.1037 24.9554 20.5264 25.5134Z"
                      fill="#D9D9D9"
                    />
                  </svg>
                </div>

                <input
                  type={isPasswordVisible ? 'text' : 'password'}
                  id="input-group-1"
                  className="w-full pl-14 py-5 text-xl text-white border ps-10 p-2.5 bg-transparent border-[#097254] rounded-md"
                  placeholder="Enter your Password"
                  value={values.password}
                  error={errors.password}
                  onChange={inputHandler("password")}
                />

                {/* Eye icon for toggle */}
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute top-1/2 right-4 transform -translate-y-1/2"
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {isPasswordVisible ? (
                    <FaEyeSlash size={20} />
                  ) : (
                    <FaEye size={20} />
                  )}
                </button>

                {errors.password ? (
                  <span className="error">{errors.password}</span>
                ) : null}



              </div>

              <button
                className="w-full p-3 bg-gradient-to-r from-blue-500 to-orange-500 rounded-md text-white font-bold"
                onClick={handleSubmit}
              >
                Login
              </button>
              <div className="text-center mt-5">
                <span className="text-center mt-5 border-b-2">
                  {/* Forgot Password */}
                  <NavLink to="/labai/auth/forgot-password">
                    {" "}
                    Forgot Password
                  </NavLink>
                </span>
              </div>
              <div className="mt-10 font-normal text-base text-center">
                <h5>
                  {" "}
                  Don't have an account?{" "}
                  <span className="font-bold	">
                    <NavLink to="/labai/auth/sign-up">Sign Up</NavLink>
                  </span>
                </h5>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
