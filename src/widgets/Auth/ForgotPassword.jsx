import React, { useEffect, useState } from "react";
import { Logo, loginLogoIcon, userIcon } from "../../assets/codSVG/AllSVG";
import { useDispatch, useSelector } from "react-redux";
import { forgotPasswordAsync } from "../../features/actions/auth/index.js";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const { name } = useParams();
  const navigate = useNavigate();
  // const { login } = useSelector((state) => state.auth);

  console.log(name, "name");
  const [values, setValues] = useState({
    email: "",
  });
  console.log(values, "values");
  const [errors, setErrors] = useState({
    email: "",
  });

  const [submit, setSubmit] = useState(false);
  const { authLoading } = useSelector(state => state.auth);

  const inputHandler = (fieldName) => {
    return (e) => {
      setValues({ ...values, [fieldName]: e.target.value });
    };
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

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
  
    if (Object.keys(validationErrors).length === 0) {
      setSubmit(true);
    }
  };

  useEffect(() => {
    if (submit) {
      const payload = {
        email: values.email,
      };

      dispatch(forgotPasswordAsync(payload))
      .unwrap()
      .then((response) => {
        resetForm();
        toast.success(response.message);
      })
      .catch((error) => {
        const errorMessage = error.message || "Failed to send reset instructions";
        setErrors({ email: errorMessage });
        toast.error(errorMessage);
      });

    setSubmit(false);
  }
}, [submit, dispatch]);



  const resetForm = () => {
    setValues({
      email: ""
    });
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
       {authLoading ? (<Loader />) : ""}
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
        <div className="flex flex-col justify-center mt-10  bg-[#023C2B]  p-16">
          <div className="">
            <p className="font-normal  text-3xl text-[#FFFFFF] mb-2">
              Forgot <strong className="font-bold">Password?</strong>{" "}
            </p>
            <p className="font-normal  text-lg  text-[#FFFFFF] mb-10">
              No worries, we'll send you reset instructions
            </p>

            <form>
              <label
                for="input-group-1"
                class="block mb-2 text-lg font-normal text-[#FFFFFF]"
              >
                Your Email
              </label>
              <div class="relative mb-6">
                <div class="absolute inset-y-0 start-3 flex items-center text-3xl">
                  <CiMail />

                </div>

                <input
                  type="text"
                  id="input-group-1"
                  className="w-full pl-14 px-16 py-5 text-xl text-white border border ps-10 p-2.5 bg-transparent border-[#097254] rounded-md"
                  placeholder="Enter your Email"
                  value={values.email}
                  error={errors.email}
                  onChange={inputHandler("email")}
                />
                {errors.email ? (
                  <span className="error">{errors.email}</span>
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
                  onClick={() => navigate(-1)}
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
