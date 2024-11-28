import React, { useEffect, useState } from "react";
import { Logo, loginLogoIcon } from "../../assets/codSVG/AllSVG";
import { useDispatch, useSelector } from "react-redux";
import { loginAsync, registerAsync } from "../../features/actions/auth";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaLock } from "react-icons/fa";

export default function ResetPassword() {
  const dispatch = useDispatch();
  // const { name } = useParams();
  const navigate = useNavigate();
  // const { login } = useSelector((state) => state.auth);

  // console.log(name, "a'dlasd");
  const [values, setValues] = useState({
    // companyName: name,
    // email: "",
    password: "",
    confirmPassword: "",
  });
  console.log(values, "values");
  const [errors, setErrors] = useState({
    // email: "",
    password: "",
    confirmPassword: "",
  });

  const [submit, setSubmit] = useState(false);

  const inputHandler = (fieldName) => {
    return (e) => {
      setValues({ ...values, [fieldName]: e.target.value });
    };
  };

  const validateForm = () => {
    const newErrors = {};
    // const checkEmail = /\S+@\S+\.\S+/;

    // Validate email
    // if (!values.email) {
    //   newErrors.email = "Email is required";
    // } else if (!checkEmail.test(values.email)) {
    //   newErrors.email = "Invalid email format";
    // }

    if (!values.password) {
      newErrors.password = "password is required";
    }

    if (!values.confirmPassword) {
      newErrors.confirmPassword = "confirm password is required";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors(validateForm(values));
    setSubmit(true);
  };

  // useEffect(() => {
  //   if (submit) {
  //     if (Object.keys(errors).length == 0) {
  //       let formData = new FormData(); // Resetting the formData
  //       console.log(values, "valuessadas");
  //       Object.keys(values).forEach((key) => {
  //         formData.append(key, values[key]);
  //       });

  //       dispatch(loginAsync(formData));
  //     }
  //     setSubmit(false);
  //   }
  // }, [submit]);

  // useEffect(() => {
  //   if (login.statusCode == 200) {
  //     localStorage.setItem("token", login.token);
  //     navigate("/vendor");
  //   }
  // }, [login]);

  return (
    <div className="grid grid-cols-12 border-r-2 p-20 h-screen	 bg-cover bg-grey bg-center bg-login text-white ">
      <div className="col-span-7 text-black  ">
        <div className="flex flex-col justify-center items-center p-14 bg-cover">
          <div className="text-center text-[#FFFFFF]">
            <h1 className="text-4xl font-bold mb-14 py-20 flex justify-center">
              {loginLogoIcon}
            </h1>
            <h2 className="text-6xl font-normal  text-[#109C73]">
              Intelligent <span className="font-bold">Diagnostics</span>
            </h2>
            <p className="text-4xl  font-light text-[#109C73] mt-2">
              for Advanced Device Care
            </p>
          </div>
        </div>
      </div>
      <div className=" col-span-4 mt-20">
        <div className="flex flex-col justify-center mt-1  bg-[#023C2B]  p-16">
          <div className="">
            <p className="font-normal  text-3xl text-[#FFFFFF] mb-2">
              Reset <strong className="font-bold">Password?</strong>{" "}
            </p>
            <p className="font-normal  text-lg  text-[#FFFFFF] mb-10">
              No worries, we'll send you reset instructions
            </p>

            <form>
              <label
                for="input-group-1"
                class="block mb-2 text-lg font-normal text-[#FFFFFF]"
              >
                New Password
              </label>
              <div class="relative mb-6">
                <div class="absolute inset-y-0 text-2xl start-0 flex items-center ps-3.5">
                <FaLock />

                </div>

                <input
                  type="text"
                  id="input-group-1"
                  className="w-full pl-14 py-5 text-xl text-[#097254] border ps-10 p-2.5 bg-transparent border-[#097254] rounded-md"
                  placeholder="Enter your New Password"
                  value={values.password}
                  error={errors.password}
                  onChange={inputHandler("password")}
                />
                 {errors.password ? (
                  <span className="error">{errors.password}</span>
                ) : null}
              </div>

              <label
                for="input-group-1"
                class="block mb-2 text-lg font-normal text-[#FFFFFF]"
              >
                Confirm Password
              </label>
              <div class="relative mb-6">
                <div class="absolute inset-y-0 start-0 text-2xl flex items-center ps-3.5">
                <FaLock />

                </div>

                <input
                  type="text"
                  id="input-group-1"
                  className="w-full pl-14 py-5 text-xl text-[#097254] border ps-10 p-2.5 bg-transparent border-[#097254] rounded-md"
                  placeholder="Enter your confirm Password"
                  value={values.confirmPassword}
                  error={errors.confirmPassword}
                  onChange={inputHandler("confirmPassword")}
                />
                 {errors.confirmPassword ? (
                  <span className="error">{errors.confirmPassword}</span>
                ) : null}
              </div>

              <button
                className="w-full p-3 bg-gradient-to-r from-blue-500 to-orange-500 rounded-md text-white font-bold"
                onClick={handleSubmit}
              >
                Submit
              </button>
             

              <div>
                <span
                  className="font-bold mt-24 px-1 flex justify-center items-center cursor-pointer"
                
                >
                  <FaArrowLeft />
                  <span className="px-2">Back to login</span>
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
