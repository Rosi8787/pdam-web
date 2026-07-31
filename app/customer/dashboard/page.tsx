
import { Customer } from "@/app/types";
import { getCookies } from "@/lib/sever-cookies";

type ResultData = {
  success: boolean;
  message: string;
  data: Customer;
};
async function getUserProfile(): Promise<Customer | null> {
  try {
    const token = await getCookies(`accessToken`);
    const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/Customers/me`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
        Authorization: `Bearer ${token}`,
      },
    });

    const responseData: ResultData = await response.json();
    console.log(responseData);
    if (!response.ok) {
      console.log(responseData?.message);
      return null;
    }

    return responseData.data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export default async function UserProfilePage() {
  const customerData = await getUserProfile();
  if (customerData == null) {
    return <div className="w-full p-5">Sorry, admin data does not exists</div>;
  }

    return (
      <div className="w-full h-dvh p-5 justify-center items-center bg-sky-50 ">
        <div className="bg-white rounded-2xl px-10 py-40 border : shadow-2xl mx-30 mt-20">
          <h1 className="font-bold text-sky-500 text-xl">Admin Profile</h1>
          <table className="">
            <tbody className="">
              <tr>
                <td className="p-2">name</td>
                <td className="p-2">: {customerData.name}</td>
              </tr>
              <tr>
                <td className="p-2">User Id</td>
                <td className="p-2">: {customerData.user_id}</td>
              </tr>
              <tr>
                <td className="p-2">Phone</td>
                <td className="p-2">: {customerData.phone}</td>
              </tr>
              <tr>
                <td className="p-2">Username</td>
                <td className="p-2">: {customerData.user.username}</td>
              </tr>
              <tr>
                <td className="p-2">Address</td>
                <td className="p-2">: {customerData.address}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  
}

// export interface User {
//   id: number;
//   username: string;
//   password: string;
//   role: string;
//   owner_token: string;
//   createdAt: string;
//   updatedAt: string;
// }
