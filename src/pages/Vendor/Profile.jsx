import React, { useEffect, useState } from "react";
import { editIcon, userIcon } from "../../assets/codSVG/AllSVG";
import profile from "../../assets/profile.png"
export default function Profile() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [editProfile, setEditProfile] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
  });
  const [submit, setSubmit] = useState(false);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const inputHandler = (fieldName) => {
    return (e) => {
      setValues({ ...values, [fieldName]: e.target.value });
    };
  };

  const validateForm = () => {
    const newErrors = {};

    if (!values.name) {
      newErrors.name = "Name is required";
    }

    if (!values.email) {
      newErrors.email = "Email is required";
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
        let config = {
          headers: {
            token: localStorage.getItem("token"),
            "Content-Type": "application/json",
          },
        };

        dispatch(generateKeysAsync({ formData, config }));
      }
      setSubmit(false);
    }
  }, [submit]);

  const handleEditProfile = (e) => {
    e.preventDefault();
    setEditProfile(true);
  };
  const items = [
    {
      title: "Personal Information",
      content: (
        <form className="">
          <div className="grid grid-cols-2">
            <div className="m-4 ">
              <label
                for="Name"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Name"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.name}
                  error={errors.name}
                  onChange={inputHandler("name")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Name
                </span>
              </label>
              {errors.name ? (
                <span className="error">{errors.name}</span>
              ) : null}
            </div>
            <div className="m-4">
              <label
                for="Email"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="Email"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.email}
                  error={errors.email}
                  onChange={inputHandler("email")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Email
                </span>
              </label>
              {errors.email ? (
                <span classemail="error">{errors.email}</span>
              ) : null}
            </div>
            <div className="m-4">
              <label
                for="phoneNumber"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="phoneNumber"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.phoneNumber}
                  error={errors.phoneNumber}
                  onChange={inputHandler("phoneNumber")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                Phone Number
                </span>
              </label>
              {errors.phoneNumber ? (
                <span classphoneNumber="error">{errors.phoneNumber}</span>
              ) : null}
            </div>
          </div>
          {editProfile ? (
            <div className="flex justify-end">
              <button className="custom-gradient-background text-base	 font-medium text-white px-4 py-4 rounded-lg mt-4 ">
                Save
              </button>
            </div>
          ) : (
            <div className="flex justify-end">
              <button
                onClick={() => handleEditProfile()}
                className="custom-gradient-background text-base	 font-medium text-white px-10 py-4 rounded-lg mt-4 "
              >
                Edit
              </button>
              <button
                onClick={() => handleEditProfile()}
                className="mx-4 border-2  text-base font-medium text-[#2C2C2C] px-10 py-4 rounded-lg mt-4 "
              >
                cancel
              </button>
            </div>
          )}
        </form>
      ),
    },
    {
      title: "Change Password",
      content: (
        <form>
          <div className="grid grid-cols-2">
            <div className="m-4 ">
              <label
                for="oldPassword"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="password"
                  id="oldPassword"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.oldPassword}
                  error={errors.oldPassword}
                  onChange={inputHandler("oldPassword")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Old Password
                </span>
              </label>
              {errors.oldPassword ? (
                <span className="error">{errors.oldPassword}</span>
              ) : null}
            </div>
            <div className="m-4">
              <label
                for="Email"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="password"
                  id="newPassword"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.newPassword}
                  error={errors.newPassword}
                  onChange={inputHandler("newPassword")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  New Password
                </span>
              </label>
              {errors.newPassword ? (
                <span className="error">{errors.newPassword}</span>
              ) : null}
            </div>
            <div className="m-4">
              <label
                for="confirmPassword"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="password"
                  id="confirmPassword"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.confirmPassword}
                  error={errors.confirmPassword}
                  onChange={inputHandler("confirmPassword")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Confirm Password
                </span>
              </label>
              {errors.newPassword ? (
                <span className="error">{errors.newPassword}</span>
              ) : null}
            </div>
          </div>

          <div className="flex justify-end">
            <button className="custom-gradient-background text-base	 font-medium text-white px-4 py-4 rounded-lg mt-4 ">
              Save
            </button>
          </div>
        </form>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-md p-2">
      <div className="flex items-center gap-5 border-b pb-3 mx-2">
        <div className="bg-[#F2FFFB] py-4 rounded-full w-[4rem] flex justify-center">
          {userIcon}
        </div>
        <h5 className="text-3xl font-semibold text-greem-c">Edit Profile</h5>
      </div>

      <div className="grid grid-cols-12 gap-4 mt-4 border-b pb-5">
        <div className="ps-2 col-span-4 mr-20">
        <div className="relative flex justify-center">
            <img
              src={profile}
              alt="Profile"
              className="w-3/4 h-3/4 rounded-full object-cover border border-gray-300"
            />
            <button
              className="absolute bottom-10 right-16 bg-[#F2FFFB] text-white p-4 rounded-full shadow-md"
              title="Edit Profile Picture"
            >
             {editIcon}
            </button>
          </div>

        </div>

        <div className="ps-2 col-span-8">
          <div className="mx-auto">
            {items.map((item, index) => (
              <div key={index} className="border-b border-gray-200">
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex justify-between border-b border-gray-200 items-center p-4 text-[#014933] font-normal text-xl"
                >
                  <span className="font-medium text-gray-700">
                    {item.title}
                  </span>
                  <svg
                    className={`w-5 h-5 transform ${
                      activeIndex === index ? "rotate-180" : ""
                    } transition-transform`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {activeIndex === index && (
                  <div className="p-4 ">{item.content}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
