import pg from "pg"

export default function NewPostPage(){
    async function handleSavePost(formData){
        "use server";
        console.log("saving post to the database");

        const db = new pg.Pool({connectionString: process.env.DB_CONN});
        const id = formData.get("id");
        const name = formData.get("name")
        const title = formData.get("title");
        const content = formData.get("content");

        await db.query('insert into posts (id,name, title, content)Values($1,$2,$3,$4  )',[
            id,
            name,
            title,
            content,
        ]);
        console.log("post saved!");
    }
    return (
        <form action={handleSavePost}>
            <label htmlFor="id">id</label>
            <input id="id" name="id" type="text"/>
            <label htmlFor="name">name</label>
            <input id="name" name="name" type="text"/>
            <label htmlFor="title">Title</label>
            <input id="title" name="title" type="text"/>
            <label htmlFor="content">Content</label>
            <textarea id="content" name="content"/>
            <button type="submit">save</button>
        </form>
    );
}