import React, { useEffect, useState } from "react";
import { editIcon, userIcon } from "../../assets/codSVG/AllSVG";
import profile from "../../assets/user.png"
import { getProfileAsync, updateProfileAsync, changePasswordAsync, uploadImageAsync } from "../../features/actions/vendor";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
export default function Profile() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [editProfile, setEditProfile] = useState(false);

  const { profileData, assets,updatedProfile } = useSelector(state => state.vendor);

  console.log(updatedProfile, "updatedProfile")
  const [imageUrl, setImageUrl] = useState(profile); // Default to static image
  // const [uploading, setUploading] = useState(false); // For showing loading state


  const dispatch = useDispatch();

  const [values, setValues] = useState({
    name: "",
    email: "",
    phone_number: "",
    old_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone_number: "",
    old_password: "",
    new_password: "",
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

    if (!values.phone_number) {
      newErrors.phone_number = "Phone number is required";
    }

    if(!values.old_password){
      newErrors.old_password = "Old password is required"
    }

    if(!values.new_password){
      newErrors.new_password = "New password is required"
    }

    if(!values.confirm_password){
      newErrors.confirm_password = "Confirm password is required"
    }
      
    return newErrors;
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setErrors(validateForm(values));
  //   setSubmit(true);
  // };


  useEffect(() => {
    console.log("Profile data:", profileData);
    dispatch(getProfileAsync());
  }, [dispatch]);


 // Update form values and avatar when profileData changes
 useEffect(() => {
  if (profileData) {
    setValues({
      name: profileData.name || "",
      email: profileData.email || "",
      phone_number: profileData.phone_number || "",
    });

  }
}, [profileData, dispatch]);


  const handleEditProfile = (e) => {
    e.preventDefault();
    setEditProfile(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    
    dispatch(updateProfileAsync({ name: values.name, phone_number: values.phone_number }));
    setEditProfile(false); // Disable edit mode after saving
  };



  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    // Dispatch Redux action for API call
    dispatch(uploadImageAsync(formData))
      .unwrap()
      .then((response) => {
        if (response?.file_url) {
          setImageUrl(response.file_url); // Update profile image
        }
      })
      .catch((error) => {
        console.error("Error uploading file:", error);
        toast.error(error.message || "Failed to upload profile picture.");
      });
  };


  const handleSavePassword = (e) => {
    console.log(values, "values")
    e.preventDefault();

    if(values.old_password === "" || values.new_password === "" || values.confirm_password === ""){
      toast.error("All fields are required")
      return
    }

    if(values.new_password !== values.confirm_password){
      toast.error("New password and confirm password do not match")
      return
    }

    if(values.old_password === values.new_password){
      toast.error("Old password and new password cannot be the same")
      return
    }

    //add the condition if there is empty field




    dispatch(changePasswordAsync({
      old_password: values.old_password,
      new_password: values.new_password,
      confirm_password: values.confirm_password
    }));
    //clear form
    setValues({
      old_password: "",
      new_password: "",
      confirm_password: "",
    });
  };

  const handleCancelProfile = (e) => {
    e.preventDefault();
    setEditProfile(false);
  }

useEffect(() => {
  if (assets.statusCode == 200) {
    dispatch(updateProfileAsync({ avatar: assets.data.image_url }));
  }
}, [assets]);
useEffect(() => {
  if (updatedProfile.statusCode == 200) {
console.log(updatedProfile, "updatedProfile")
    dispatch(getProfileAsync());
  }
},[updatedProfile])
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
                  disabled={!editProfile}
                  style={{
                    cursor: editProfile ? "text" : "not-allowed",
                  }}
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
                  disabled
                  style={{
                    cursor: "not-allowed",
                  }}
                // onChange={inputHandler("email")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Email
                </span>
              </label>
              {/* {errors.email ? (
                <span classemail="error">{errors.email}</span>
              ) : null} */}
            </div>
            <div className="m-4">
              <label
                for="phone_number"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="text"
                  id="phone_number"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.phone_number}
                  error={errors.phone_number}
                  onChange={inputHandler("phone_number")}
                  disabled={!editProfile}
                  style={{
                    cursor: editProfile ? "text" : "not-allowed",
                  }}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Phone Number
                </span>
              </label>
              {errors.phone_number ? (
                <span className="error">{errors.phone_number}</span>
              ) : null}
            </div>
          </div>


          {/* Action Buttons */}
          <div className="flex justify-end">
            {editProfile ? (

              <div className="flex space-x-4">

                <button
                  onClick={handleSaveProfile}
                  className="custom-gradient-background text-base font-medium text-white px-4 py-4 rounded-lg mt-4"
                >
                  Save
                </button>
                <button
                  onClick={handleCancelProfile}
                  className="custom-gradient-background text-base font-medium text-white px-4 py-4 rounded-lg mt-4"
                >
                  Cancel
                </button>

              </div>
            ) : (
              <button
                onClick={handleEditProfile}
                className="custom-gradient-background text-base font-medium text-white px-10 py-4 rounded-lg mt-4"
              >
                Edit
              </button>
            )}
          </div>

          {/* {editProfile ? (
            <div className="flex justify-end">
              <button 
              onClick={() => handleSavePassword()}
              className="custom-gradient-background text-base	 font-medium text-white px-4 py-4 rounded-lg mt-4 ">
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
                onClick={() => handleSaveProfile()}
              className="custom-gradient-background text-base	 font-medium text-white px-10 py-4 rounded-lg mt-4 ">
                Save
              </button> */}


          {/* <button
                onClick={() => handleCancelProfile()}
                className="mx-4 border-2  text-base font-medium text-[#2C2C2C] px-10 py-4 rounded-lg mt-4 "
              >
                cancel
              </button> */}
          {/* </div>
          )} */}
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
                for="old_password"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="password"
                  id="old_password"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.old_password}
                  error={errors.old_password}
                  onChange={inputHandler("old_password")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Old Password
                </span>
              </label>
              {errors.old_password ? (
                <span className="error">{errors.old_password}</span>
              ) : null}
            </div>
            <div className="m-4">
              <label
                for="new_password"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="password"
                  id="new_password"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.new_password}
                  error={errors.new_password}
                  onChange={inputHandler("new_password")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  New Password
                </span>
              </label>
              {errors.new_password ? (
                <span className="error">{errors.new_password}</span>
              ) : null}
            </div>
            <div className="m-4">
              <label
                for="confirm_password"
                class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
              >
                <input
                  type="password"
                  id="confirm_password"
                  class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                  placeholder="John"
                  value={values.confirm_password}
                  error={errors.confirm_password}
                  onChange={inputHandler("confirm_password")}
                />

                <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                  Confirm Password
                </span>
              </label>
              {errors.confirm_password ? (
                <span className="error">{errors.confirm_password}</span>
              ) : null}
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button
              onClick={handleSavePassword}
              className="custom-gradient-background text-base	 font-medium text-white px-4 py-4 rounded-lg mt-4 ">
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
        <h5 className="text-3xl font-semibold text-greem-c">
          {editProfile ? "Profile Edit" : "Profile"}
        </h5>
      </div>

      <div className="grid grid-cols-12 gap-4 mt-4 border-b pb-5">

        <div className="ps-2 col-span-4 mr-20">
          <div className="relative flex justify-center">
            <img
              src={assets?.statusCode== 200 ? assets?.data?.image_url :profileData.avatar ? profileData.avatar : imageUrl}
              alt="Profile"
              className="w-3/4 h-3/4 rounded-full object-cover border border-gray-300"
            />
            <button
              onClick={() => document.getElementById("fileInput").click()}
              className="absolute bottom-10 right-16 bg-[#F2FFFB] text-white p-4 rounded-full shadow-md"
              title="Edit Profile Picture"
            >
              {editIcon}
            </button>
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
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
                    className={`w-5 h-5 transform ${activeIndex === index ? "rotate-180" : ""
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
