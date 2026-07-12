import { useState } from "react";
import "./Schedule.css";


function Schedule(){


const [works,setWorks] = useState([]);


const [form,setForm] = useState({

date:"",
start:"",
end:"",
break:""

});



function handleChange(e){

setForm({

...form,

[e.target.name]:e.target.value

})

}



function calculateHours(){


const start = new Date(`2026-01-01T${form.start}`);

const end = new Date(`2026-01-01T${form.end}`);


let hours = (end-start)/1000/60/60;


hours -= Number(form.break || 0)/60;


return hours.toFixed(2);

}



function addWork(){


const newWork={

...form,

hours:calculateHours()

};


setWorks([...works,newWork]);


setForm({

date:"",
start:"",
end:"",
break:""

})


}



return (

<div className="schedule">


<h1>📅 Mes horaires</h1>



<div className="form">


<input
type="date"
name="date"
value={form.date}
onChange={handleChange}
/>


<input
type="time"
name="start"
value={form.start}
onChange={handleChange}
/>



<input
type="time"
name="end"
value={form.end}
onChange={handleChange}
/>



<input
type="number"
name="break"
value={form.break}
onChange={handleChange}
/>

<input
    type="number"
    placeholder="Pause (minutes)"
    name="break"
    value={form.break}
    onChange={handleChange}
/>



<button onClick={addWork}>

Ajouter

</button>


</div>



<h2>Historique</h2>



{

works.map((work,index)=>(


<div className="work-card" key={index}>


<p>📅 {work.date}</p>

<p>
🕘 {work.start} → {work.end}
</p>

<p>
☕ Pause : {work.break} min
</p>

<p>
⏱ Total : {work.hours} h
</p>


</div>


))

}



</div>

)


}


export default Schedule;