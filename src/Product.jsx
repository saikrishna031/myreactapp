function Product(){
    // const lst=["Apple", "Banana", "Mango", "Orange"]

    const Student=[
        {id:1, name:"Ravi",age:20},
        {id:2, name:"Akshay",age:21},
        {id:3, name:"Gagan",age:22},
        {id:4, name:"Swati",age:20},

    ]
    return <>

        {/* <ul>
            {lst.map((lsv,index)=><li key={index}>{lsv}</li>)}

            {Student.map(std=>(
                <li key={std.id}>{std.name}--{std.age}</li>
            ))}
        </ul> */}


        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                </tr>
            </thead>
            <tbody>
                {Student.map(std=>(
                <tr key={std.id}>
                    <td>{std.id}</td>
                    <td>{std.name}</td>
                    <td>{std.age}</td>

                </tr>
                ))}
            </tbody>

        </table>

        
            <button>Click me</button>    
    </>
}

export default Product