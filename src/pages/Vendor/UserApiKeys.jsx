import React, { useEffect, useState } from "react";
import {
  copyClipIcon,
  crossIcon,
  deleteIcon,
  userReportIcon,
} from "../../assets/codSVG/AllSVG";
import { Dialog } from "@material-tailwind/react";
import { useDispatch, useSelector } from "react-redux";
import {
  generateKeysAsync,
  getAllScretKeysAsync,
  deleteKeyAsync
} from "../../features/actions/vendor";
import moment from "moment/moment";
import axios from "axios";
import Loader from "../../components/Loader";
import { toast } from "react-toastify";
import { config } from "../../constant";
export default function UserApiKeys() {


  const dispatch = useDispatch();
  const [isCopied, setIsCopied] = useState(false);

  const { getAllKeys, generateKeys, authLoading } = useSelector((state) => state.vendor);

  const [size, setSize] = useState(null);
  const [showSaveKey, setSaveKey] = useState(false);
  const [getAllkeys, setgetAllkeys] = useState([]);
  const [values, setValues] = useState({
    name: "",
  });
  console.log(showSaveKey, "values");
  const [errors, setErrors] = useState({
    name: "",
  });

  const [submit, setSubmit] = useState(false);

  const handleOpen = (value) => {
    setSize(value);
    setSaveKey(false)
    setapiKey("")
    setValues({})
  };

  const [apiKey, setapiKey] = useState();

  // const copyToClipboard = () => {
  //   navigator.clipboard.writeText(apiKey).then(
  //     (resp) => {
  //       console.log(resp, "resp")
  //       alert("URL copied to clipboard!");
  //     },
  //     (err) => {
  //       console.error("Failed to copy: ", err);
  //     }
  //   );
  // };
  // const copyToClipboard = () => {
  //   navigator.clipboard.writeText(apiKey).then(
  //     () => {
  //       setIsCopied(true);
  //       setTimeout(() => setIsCopied(false), 2000); // Hide tooltip after 2 seconds
  //     }),
  //     (err) => {
  //       console.error("Failed to copy: ", err);
  //     }
  // }


  const copyToClipboard = () => {
    // Copy the value of the input to the clipboard
    navigator.clipboard.writeText(apiKey).then(() => {
      setIsCopied(true);

      // Reset the tooltip after 2 seconds
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    });
  };


  // useEffect(() => {
  //   let config = {
  //     headers: {
  //       token: localStorage.getItem("token"),
  //     },
  //   };

  //   dispatch(getAllScretKeysAsync(config));
  // }, []);

  useEffect(() => {
    if (getAllKeys?.data?.length > 0) {
      setgetAllkeys(getAllKeys?.data);
    }
  }, [getAllKeys]);

  const inputHandler = (fieldName) => {
    return (e) => {
      setValues({ ...values, [fieldName]: e.target.value });
    };
  };



  useEffect(() => {
    let config = {
      headers: {
        'ngrok-skip-browser-warning': 'true',
        'token': localStorage.getItem('token'),
      },
    };

    dispatch(getAllScretKeysAsync(config));
  }, []);
  useEffect(() => {
    console.log(getAllKeys, "getAllKeys");
    if (getAllKeys?.data?.length >= 0) {

      setgetAllkeys(getAllKeys?.data);
    }
  }, [getAllKeys]);

  const validateForm = () => {
    const newErrors = {};

    if (!values.name) {
      newErrors.name = "Name is required";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors(validateForm(values));
    setSubmit(true);
  };

  const handleDeleteKey = (id) => {
    dispatch(deleteKeyAsync(id))
      .unwrap()
      .then(() => {
        console.log("Key deleted successfully");
        // Refetch keys after deletion
        const config = {
          headers: {
            'ngrok-skip-browser-warning': 'true',
            'token': localStorage.getItem('token'),
          },
        };
        dispatch(getAllScretKeysAsync(config));
      })
      .catch((error) => {
        console.error("Failed to delete key:", error);
      });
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
            'ngrok-skip-browser-warning': 'true',
            'token': localStorage.getItem('token'),
            'Content-Type': 'application/json'
          },
        };

        dispatch(generateKeysAsync({ formData, config }));
      }
      setSubmit(false);
    }
  }, [submit]);

  useEffect(() => {
    if (generateKeys?.data) {
      setSaveKey(true)
      setapiKey(generateKeys?.data?.secret_key)
      let config = {
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'token': localStorage.getItem('token'),
        },
      };

      dispatch(getAllScretKeysAsync(config));
    }
  }, [generateKeys])
  return (
    <div className="bg-white rounded-md p-2">
      {/* {authLoading ? (<Loader /> )  : ''} */}
      <div className="flex items-center justify-between  gap-5 border-b pb-3 mx-2">
        <div className="flex items-center">
          <div className="bg-[#F2FFFB] py-4 rounded-full w-[4rem] flex justify-center">
            {userReportIcon}
          </div>
          <h5 className="text-3xl font-semibold text-greem-c ">
            User Activity Reports{" "}
          </h5>
        </div>
        <div>
          <button
            onClick={() => handleOpen("md")}
            className="custom-gradient-background text-base	 font-medium text-white px-4 py-4 rounded-lg mt-4 "
          >
            Create new secret key
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 mt-4 border-b pb-5  ">
        <div>
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-[#DFEAE6] text-left">
                <th className="px-4 py-6">Sr. No</th>
                <th className="px-4 py-6">Name</th>
                <th className="px-4 py-6">Secret key </th>
                <th className="px-4 py-6">Created Date</th>
                <th className="px-4 py-6">Created by</th>
                <th className="px-4 py-6">Count</th>

                <th className="px-4 py-6">Action</th>
              </tr>
            </thead>
            <tbody>
              {getAllkeys?.length > 0 &&
                getAllkeys.map((user, index) => (
                  <tr key={index} className="border-b">
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{user.name}</td>

                    <td className="px-4 py-2 flex items-center">
                      {user.secret_key.slice(0, 5)}....
                      {user.secret_key.slice(-5)}
                    </td>
                    <td className="px-4 py-2">
                      {moment(user.created_date).format("DD MMM, yy")}
                    </td>
                    <td className="px-4 py-2">{user.created_by_user}</td>
                    <td className="px-4 py-2">{user.count}</td>
                    <td
                      className="cursor-pointer"
                      onClick={() => handleDeleteKey(user.id)}
                    >
                      {deleteIcon}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <Dialog
          open={
            size === "xs" ||
            size === "sm" ||
            size === "md" ||
            size === "lg" ||
            size === "xl" ||
            size === "xxl"
          }
          size={"md"}
        // handler={handleOpen}
        >
          {!showSaveKey ? (
            <div className="p-10">
              <div className="flex justify-between border-b-2 border-[#E5E5EF]">
                <h5 className="text-greem-c text-2xl font-semibold mb-2">
                  {" "}
                  Create new secret key
                </h5>
                <span
                  className="cursor-pointer	"
                  onClick={() => handleOpen(null)}
                >
                  {crossIcon}
                </span>
              </div>

              <h5 className="text-base font-normal mt-5 text-[#2C2C2C]">
                This API key is tied to your user and can make requests against
                the selected project. If you are removed from the organization
                or project, this key will be disabled.
              </h5>
              <div className="grid grid-cols text-left mt-6">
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
              <div className="flex justify-start">
                <button
                  onClick={handleSubmit}
                  className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-4 rounded-lg mt-4"
                >
                  Submit
                </button>
              </div>
            </div>
          ) : (
            <div className="p-10">
              <div className="flex justify-between border-b-2 border-[#E5E5EF]">
                <h5 className="text-greem-c text-2xl font-semibold mb-2">
                  {" "}
                  Save your key
                </h5>
                <span
                  className="cursor-pointer	"
                  onClick={() => handleOpen(null)}
                >
                  {crossIcon}
                </span>
              </div>

              <h5 className="text-base font-normal mt-5 text-[#2C2C2C]">
                Please save this secret key somewhere save and accessible. For
                security reasons, you won't be able to view it again through
                your OpenAl account. If you lose this secret key, you'll need to
                generate a new one.
              </h5>

              <div className="grid grid-cols relative text-left mt-6">
                <input
                  id="apiKey"
                  type="text"
                  value={apiKey}
                  readOnly
                  className="w-full p-2 py-3 pl-3 pr-10 border rounded-md outline-none"
                  placeholder="Enter URL"
                />
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-blue-500 hover:bg-gray-100 rounded-md"
                  title={isCopied ? "Copied" : "Copy"}  // Tooltip text changes here
                >
                  {isCopied ? (
                    <span className="flex items-center text-green-500">Copied✅</span> // Show "Copied" icon
                  ) : (
                    copyClipIcon // Show the original copy icon
                  )}
                </button>
              </div>


              <div className="flex justify-end" onClick={() => handleOpen(null)}>
                <button className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-4 rounded-lg mt-4">
                  Close
                </button>
              </div>
            </div>
          )}
        </Dialog>
      </div>
    </div>
  );
}
