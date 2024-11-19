import React, { useState } from "react";
import {
  copyClipIcon,
  crossIcon,
  editIcon,
  userReportIcon,
} from "../../assets/codSVG/AllSVG";
import { Dialog } from "@material-tailwind/react";

export default function UserApiKeys() {
  const [size, setSize] = useState(null);
  const [showSaveKey, setSaveKey] = useState(false);
  const handleOpen = (value) => setSize(value);

  const tableData = [
    {
      id: "01",
      name: "Nancy Martino",
      secretkey: "kkjakdjaksjdkafiqjwedwedamda",
      createdAt: "10 nov",
      created_by: "sanjeev",
    },
    {
      id: "01",
      name: "Nancy Martino",
      secretkey: "kkjakdjaksjdkafiqjwedwedamda",
      createdAt: "10 nov",
      created_by: "sanjeev",
    },
    {
      id: "01",
      name: "Nancy Martino",
      secretkey: "kkjakdjaksjdkafiqjwedwedamda",
      createdAt: "10 nov",
      created_by: "sanjeev",
    },
  ];

  const [apiKey, setapiKey] = useState("https://example.com");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url).then(
      () => {
        // alert("URL copied to clipboard!");
      },
      (err) => {
        console.error("Failed to copy: ", err);
      }
    );
  };
  return (
    <div className="bg-white rounded-md p-2">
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

                <th className="px-4 py-6">Action</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((user, index) => (
                <tr key={index} className="border-b">
                  <td className="px-4 py-2">{user.id}</td>
                  <td className="px-4 py-2">{user.name}</td>

                  <td className="px-4 py-2 flex items-center">
                    {/* <img
                      src={companyOneplue}
                      alt="OnePlus"
                      className="h-6 mr-2"
                    /> */}
                    {user.secretkey.slice(0, 5)}....{user.secretkey.slice(-5)}
                  </td>
                  <td className="px-4 py-2">{user.createdAt}</td>
                  <td className="px-4 py-2">{user.created_by}</td>

                  <td
                    className="cursor-pointer"
                    onClick={() => handleOpen("md")}
                  >
                    {editIcon}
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
          handler={handleOpen}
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
              <div className="grid grid-cols text-left   mt-6">
                <label
                  for="Name"
                  class="relative block rounded-md text-[#3E3E3E]  text-base	 font-medium	 shadow-sm bg-white"
                >
                  <input
                    type="text"
                    id="Name"
                    class="ps-3 peer text-base font-normal text-[#3F3F3F] border bg-transparent placeholder-transparent  focus:outline-none h-[4rem] w-full "
                    placeholder="John"
                  />

                  <span class="pointer-events-none  absolute start-2.5 top-0 -translate-y-1/2  p-0.5 text-xs text-yellow peer-focus:text-[#3E3E3E] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">
                    Name
                  </span>
                </label>
              </div>
              <div className="flex justify-start">
                <button className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-4 rounded-lg mt-4">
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
                  id="url"
                  type="text"
                  value={apiKey}
                  readOnly
                  className="w-full p-2 py-3 pl-3 pr-10 border rounded-md outline-none "
                  placeholder="Enter URL"
                />
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-blue-500 hover:bg-gray-100 rounded-md"
                >
                  {copyClipIcon}
                </button>
              </div>
              <div className="flex justify-end">
                <button className="paymentFormBtn custom-gradient-background font-bold text-white px-6 py-4 rounded-lg mt-4">
                  Submit
                </button>
              </div>
            </div>
          )}
        </Dialog>


        
      </div>
    </div>
  );
}
