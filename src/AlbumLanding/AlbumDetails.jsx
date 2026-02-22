import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { GlobalAudioPlayer } from '../Context/AudioPlayerContext';

const AlbumDetails = () => {
    let location=useLocation();
    let { songs,
        setSongs,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex
       } = useContext(GlobalAudioPlayer);
    // console.log(location);
    //extract the album details only from the style
    let albumData=location?.state
    console.log("Album Data:",albumData);
    //extract the song list from the data
    let songList=albumData?.songs;
    console.log("Song Lists:",songList);
    //creat one function that will handle song functionality
    let handleSongChange=(index)=>{
        setSongs(songList);
        setCurrentSongIndex(index);
        if(currentSongIndex===index){
            setIsPlaying(!isPlaying)
        }else{
            setIsPlaying(true);
        }
    }
  return (
    <section className='w-full h-min-[calc(100vh-70px)] flex flex-col items-center pt-10'>
        {/* this article is for album details */}
      <article className='w-[95%] flex gap-2 h-[400px] bg-gray-800 px-8 py-5 pt-6 rounded-md hover:bg-gray-900 hover:ring-1 hover:ring-amber-400 transition-all duration-50'>
        {/* left aside section */}
        <aside className='basis-[30%] h-[350px] p-1 relative'>
            <img src={albumData?.albumThumbnail} 
            className='w-full h-[350px] object-cover rounded-md'
             alt={albumData?.albumTitle} />
             <span className='py-1 px-3 rounded-lg bg-amber-500 absolute top-[-12px] right-[-8px]'>{albumData?.albumType}</span>
        </aside>
        {/* right aside section  */}
        <aside className='basis-[70%] h-[350px]'>
            <h1 className='text-5xl font-bold tracking-wide px-2 py-3 '>{albumData?.albumTitle}</h1>
            <p className='px-2 py-1'>
                <span className='text-lg font-semibold mr-1 text-justify'>Description:</span>
                <span className='text-gray-200'>{albumData?.albumDesc}</span>
            </p>
            <p className='px-2 py-1'>
                <span className='text-lg font-semibold mr-1 text-justify'>Release Date:</span>
                <span className='text-gray-200'>{albumData?.albumReleaseDate}</span>
            </p>
            <p className='px-2 py-1'>
                <span className='text-lg font-semibold mr-1 text-justify'>Language:</span>
                <span className='text-gray-200'>{albumData?.albumLang}</span>
            </p>
            <p className='px-2 py-1'>
                <span className='text-lg font-semibold mr-1 text-justify'>Starcast:</span>
                <span className='text-gray-200'>{albumData?.albumStarcast}</span>
            </p>
            <p className='px-2 py-1'>
                <span className='text-lg font-semibold mr-1 text-justify'>Director:</span>
                <span className='text-gray-200'>{albumData?.albumDirector}</span>
            </p>
            <p className='px-2 py-1'>
                <span className='text-lg font-semibold mr-1 text-justify'>Language:</span>
                <span className='text-gray-200'>{albumData?.albumLang}</span>
            </p>
            <p className='px-2 py-1'>
                <span className='text-lg font-semibold mr-1 text-justify'>Number of Tracks:</span>
                <span className='text-gray-200'>{albumData?.albumSongsCount}</span>
            </p>
        </aside>
      </article>
      {/* Song list container */}
      <main className='mt-5 w-full rounded-b-md'>
        <header className='w-full'>
            <h1 className='text-3xl font-semibold py-2 px-8'>Song Collection</h1>
        </header>
        <table className='ml-8 w-[95%] mb-50'>
            <thead>
                <tr className='bg-gray-900 rounded-t-md'>
                    <td className='py-2 px-3 text-lg font-semibold'>Track No.</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Poster:</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Song Name</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Song Singer(s)</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Song Music Director</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Duration</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Size</td>
                </tr>
            </thead>
            <tbody>
                {
                    songList.length>0?(
                        songList.map((song,index)=>{
                            return(
                                <tr onClick={()=>handleSongChange(index)} key={index} className='bg-gray-800  hover:bg-gray-900 cursor-pointer transition-all duration-75 ease-in-out hover:border-t-[1px] hover:border-b-[1px] hover:border-r-[1px] hover:border-l-[1px] hover:border-amber-400'>
                                <td className='text-center'>{index+1}</td>
                                <td className='flex justify-center items-center py-2 px-2'>
                                    <img src={song?.songThumbnail} className='w-[60px] h-[60px] rounded-md' alt={song?.songTitle} />
                                </td>
                                <td className='px-2'>{song?.songTitle}</td>
                                <td className='p-1'>{song?.songSingers}</td>
                                <td className='p-2'>{song?.songMusicDirector}</td>
                                <td className='text-center p-2'>{song?.duration}</td>
                                <td className='p-2 text-center'>{song.size}</td>
                            </tr>
                            )
                        })
                    ):(<p className='text-center'>Song collection not found for this album</p>)
                }
            </tbody>
            <tfoot></tfoot>
        </table>
      </main>
    </section>
  )
}

export default AlbumDetails
