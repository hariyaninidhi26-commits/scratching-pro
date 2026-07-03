import "./Testimonials.css";

function Testimonials() {

  const users = [
    {
      name: "Emma",
      text: "Scratch helped me learn coding in a fun and easy way."
    },
    {
      name: "Liam",
      text: "I created my first game within one day!"
    },
    {
      name: "Sophia",
      text: "Amazing community with thousands of creative projects."
    }
  ];

  return (

    <section className="testimonials">

      <h4 className="section-title">
        TESTIMONIALS
      </h4>

      <h2 className="section-heading">
        What Students Say
      </h2>

      <div className="testimonial-container">

        {users.map((user,index)=>(

          <div className="testimonial-card" key={index}>

            <img
              src={`https://i.pravatar.cc/150?img=${index+10}`}
              alt={user.name}
            />

            <h3>{user.name}</h3>

            <p>"{user.text}"</p>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Testimonials;