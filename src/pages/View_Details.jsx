import { FaLocationDot } from "react-icons/fa6";
import { useLoaderData, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";
import useAxiosSecure from "../hooks/useAxiosSecure";

const View_Details = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const info = useLoaderData();
  const { user, errorToast,dark } = useAuth();
  const axiosSecure = useAxiosSecure();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const id = form.id.value;
    const expertise_Name = form.Expertise_Name.value;
    const expertise_image = info?.image;
    const doctor_Email = form.doctor_email.value;
    const doctor_Name = form.Doctor_Name.value;
    const area = info?.location;
    const user_Email = form.user_Email.value;
    const user_Name = form.user_Name.value;
    const date_and_time = new Date(Date.parse(form.date_and_time.value));
    const date = date_and_time.toLocaleString();
    const consultation_Cost = form.cost.value;
    const instruction = form.Instruction.value;
    const status = "pending";
    const booking_info = {
      id,
      expertise_Name,
      expertise_image,
      doctor_Email,
      doctor_Name,
      consultation_Cost,
      area,
      user: {
        user_Email,
        user_Name,
        date,
        instruction,
        status,
      },
    };

    //check user and provider are same or not 
    if(user_Email === doctor_Email){
      navigate(location?.state ? location.state : "/Services");
      return errorToast("Something Wrong");
    }

    try {
      const { data } = await axiosSecure.post(
        `${import.meta.env.VITE_API_URL}/Book_Appointment`,
        booking_info
      );
      navigate(location?.state ? location.state : "/Services");
      if (data.insertedId) {
        Swal.fire({
          title: "Success!",
          text: "Appointment Book Successfully!",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        });
      }
      form.reset();
    } catch (error) {
      //   console.log(error.message);
      if (error) {
        errorToast("Something Wrong");
      }
    }
  };
  return (
    <div className="lg:flex">
      <Helmet>
        <title>Nearby Care | View Details </title>
      </Helmet>
      <div className="my-4 lg:w-1/2">
        <div className="w-full max-w-md px-8 py-4 mt-16 rounded-lg shadow-lg border-2">
          <h1 className={dark? `font-serif text-green-200`:`font-serif text-[#004d99]`}>Doctor information:</h1>
          <div className="flex justify-center -mt-16 md:justify-end">
            <img
              src={info?.doctorImage?info.doctorImage:'https://i.postimg.cc/vTN8PMKb/blank-profile-picture-973460-1280.png'}
              alt=""
              className="object-cover w-32 h-32 border-2 border-blue-500 rounded-full"
            />
          </div>

          <h2 className="my-2 text-2xl font-semibold  md:mt-0">
            Dr.
            {info.doctorName}
          </h2>

          <p className="mt-2 text-sm ">
            <span>Consultation Area: </span>
            <span className="flex items-center space-x-2">
              <span>
                <FaLocationDot />
              </span>
              <span>{info.location}</span>
            </span>
          </p>
        </div>
      </div>
      <div className="lg:w-1/2 my-4 shadow-lg rounded-xl">
        <div className="max-w-2xl overflow-hidden  rounded-lg shadow-md">
          <img src={info.image} alt="" className="object-cover w-full h-64" />

          <div className="p-6">
            <div>
              <h1 className="text-2xl font-semibold">{info.expertise}</h1>
              <p className="mt-2 py-4 font-serif">
                {info.doctorName} {info.description}
              </p>
              <p>
                <span className="font-semibold">Consultation Cost:</span>{" "}
                <span>${info.consultation_cost}</span>
              </p>
            </div>

            <div className="mt-4">
              <div className="flex justify-between">
                <div className="flex items-center space-x-2">
                  <img
                    src={info.doctorImage}
                    alt=""
                    className="object-cover h-10 rounded-full"
                  />
                  <p>Dr.{info.doctorName}</p>
                </div>
                <div>
                  <button
                    onClick={() =>
                      document.getElementById("my_modal_3").showModal()
                    }
                    className="btn bg-[#7fb800] text-white"

  return null;
};

export default View_Details;
