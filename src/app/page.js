
import Client from "./components/Client";
import Server from "./components/Server";

export default function Page() {
  return (
    <div>
      {/* runs on the server */}
      <Server />
      {/* runs on the client */}
      <Client />
      {/* If you import a server component into a client componet ,that server component becomes a client component */}
      

    
        <p>This is a child</p>
        <p>This is another child</p>
        <p>So many lost...</p>
       
    </div>
  )
}