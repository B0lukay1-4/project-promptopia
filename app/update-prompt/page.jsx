// app/update-prompt/page.jsx
import { Suspense } from "react"
import EditPrompt from "./EditPrompt" // move your current code into this separate file

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EditPrompt />
    </Suspense>
  )
}

export default Page