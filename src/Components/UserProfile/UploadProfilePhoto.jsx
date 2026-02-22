import { updateProfile } from 'firebase/auth';
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast';
import { AuthUserContext } from '../../Context/AuthContextApi';
import { useNavigate } from 'react-router-dom';
import Spinner from '../../Helper/Spinner';
const UploadProfilePhoto = () => {
  let {authUser}=useContext(AuthUserContext);
  let navigate=useNavigate();
  let [photoFile, setPhotoFile] = useState("");
  let [photoPreview, setPhotoPreview] = useState(null);
  let [isLoading, setIsLoading]= useState(false);
  let handleFileInputChange = (e) => {
    let file = e.target.files[0];
    setPhotoFile(file);
    //URL.createObjectURL(file)=>converts file to preview
    setPhotoPreview(URL.createObjectURL(file))
  }
  let handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if(!photoFile){
        toast.error("Please select a file before uploading");
        return;
      }
      //converting image into binary data=>FormData()->is an API
      let fileData= new FormData();
      fileData.append("file",photoFile);
      fileData.append("upload_preset","music-application");
      fileData.append("cloud_name","dvjqzbr5k");
      //upload your binary data to the cloudinary
      let response= await fetch("https://api.cloudinary.com/v1_1/dvjqzbr5k/image/upload",{
        method:"POST",
        body: fileData
      });
      let result= await response.json();
      let imageUrl=result.url;
      //Update the profile
      await updateProfile(authUser,{
        photoURL:imageUrl
      })
      toast.success("Profile photo uploaded successfully"); 
      navigate("/user/profile");
    } catch (error) {
      toast.error(error.code.slice(5));
      console.log("Error while uploading",error);
    }setIsLoading(false);
  }
  return (
    <section className='w-[100%] h-[calc(100vh-70px)] flex flex-col justify-center items-center text-white '>
      <article className='w-[35%] bg-gray-900 flex flex-col justify-center items-center rounded-md'>
        <header className='w-full'>
          <h1 className='text-3xl text-white text-center font-bold uppercase py-6'>Upload Profile Photo</h1>
        </header>
        {photoPreview===null?(<><div className='w-[150px] h-[150px] border rounded-full flex justify-center items-center bg-gray-600'>
          No file selected
        </div></>):(<><img src={photoPreview} alt="" className='w-[150px] h-[150px] border rounded-full flex justify-center items-center bg-gray-600' /></>)}
      </article>
      <main className='w-[35%] bg-gray-900 '>
        <form onSubmit={handleSubmit}>
          <div className='flex flex-col justify-center my-3 px-6'>
            <label htmlFor="profile" className='font-semibold text-lg py-2'>Upload your Profile photo here</label>
            <input type='file'
              name='photoFile'
              id='profile'
              className='border py-2 px-4 border-gray-500 border-dotted file:bg-white file:text-black file:p-1 file:rounded file:cursor-pointer cursor-pointer'
              onChange={(handleFileInputChange)}
            />
          </div>
          <div className='flex justify-center items-center mt-3 mb-5'>
            <button className='py-2 px-6 mt-5 bg-blue-600 hover:bg-blue-700 cursor-pointer text-lg font-semibold rounded-lg'>
              Upload Profile
            </button>
          </div>
        </form>
      </main>
      {isLoading && (<section className='w-[100%] h-[100vh] bg-black/50 fixed top-0'>
            <Spinner/>
          </section>)}
    </section>
  )
}

export default UploadProfilePhoto
