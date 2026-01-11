import { useState } from 'react'
import{useDispatch} from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'
const SearchBar=()=> {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const submitHamdler=(e)=>{
    e.preventDefault()
    dispatch(setQuery(text))
    setText('')
  }
  return(
    <div>
    <form onSubmit={(e)=>{
      submitHamdler(e)
    }} className='flex bg-gray-800 gap-5 py-10 px-14'>
      <input
      value={text}
      onChange={(e)=>{
       setText(e.target.value)
      }}
      required className='w-full border-2 px-6 py-3 text-xl rounded outline-none' type='text' placeholder='search anything...'/>
       <button className='active:scale-95 cursor-pointer border-2 px-6 py-3 text-xl rounded outline-none'>Search</button>
    </form>
    </div>
  )
}
export default SearchBar