// ===================== CONFIG =====================
const API_BASE = "http://127.0.0.1:8000/api/tasks";
const tasks = [];

function el(id){ return document.getElementById(id); }

// ===================== LOCAL TASK LIST =====================
function renderLocalList(){
  const out = el("localList");
  out.innerHTML = "";
  tasks.forEach((t, i) => {
    const div = document.createElement("div");
    div.className = "local-item";
    div.innerHTML = `
      <div>
        <b>${t.title}</b>
        <div style="font-size:12px;color:#666">${t.due_date} • ${t.estimated_hours}h • imp ${t.importance}</div>
      </div>
      <button onclick="removeLocal(${i})" style="margin-left:auto">Remove</button>
    `;
    out.appendChild(div);
  });
}

function removeLocal(i){
  tasks.splice(i,1);
  renderLocalList();
}

el("addBtn").addEventListener("click", () => {
  const title = el("title").value.trim();
  const due = el("due_date").value;
  const hours = Number(el("hours").value || 0);
  const imp = Number(el("importance").value || 5);

  if(!title){ alert("Please enter a title"); return; }

  tasks.push({
    id: Date.now(),
    title,
    due_date: due,
    estimated_hours: hours,
    importance: imp,
    dependencies: []
  });

  el("title").value = "";
  el("due_date").value = "";
  el("hours").value = "";
  el("importance").value = "";
  renderLocalList();
});

// ===================== BULK JSON LOAD =====================
el("loadBulk").addEventListener("click", () => {
  const txt = el("bulk").value.trim();
  if(!txt){ alert("Paste JSON first"); return; }

  try{
    const arr = JSON.parse(txt);
    arr.forEach(a=>{
      const id = a.id || Date.now()+Math.random()*1000;
      tasks.push({
        id,
        title:a.title,
        due_date:a.due_date,
        estimated_hours:Number(a.estimated_hours||0),
        importance:Number(a.importance||5),
        dependencies:a.dependencies||[]
      });
    });
    el("bulk").value = "";
    renderLocalList();
  }catch(e){
    alert("Invalid JSON: " + e.message);
  }
});

el("clearList").addEventListener("click", () => {
  if(confirm("Clear all tasks?")){
    tasks.length = 0;
    renderLocalList();
  }
});

// ===================== ANALYZE =====================
el("analyzeBtn").addEventListener("click", analyze);

function setLoading(state){
  el("loading").style.display = state ? "inline-block" : "none";
}

async function analyze(){
  if(tasks.length === 0){
    alert("No tasks to analyze");
    return;
  }

  setLoading(true);
  const strategy = el("strategy").value;

  try{
    const res = await fetch(`${API_BASE}/analyze/?strategy=${strategy}`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify(tasks)
    });

    const data = await res.json();
    if(!res.ok){
      alert("API error: " + (data.error || "unknown"));
      return;
    }

    renderResults(data);
    loadHistory();  // refresh saved task list

  } catch(e){
    alert("Failed backend connection: " + e.message);
  } finally {
    setLoading(false);
  }
}

// ===================== RESULT RENDERING =====================
function priorityClass(score){
  if(score >= 12) return "high";
  if(score >= 7) return "medium";
  return "low";
}

function renderResults(items){
  const out = el("results");
  out.innerHTML = "";

  if(items.length === 0){
    out.innerHTML = "<div class='card'>No results</div>";
    return;
  }

  const top3 = items.slice(0,3);
  const topTitle = document.createElement("h3");
  topTitle.innerText = "Top 3 suggestions";
  out.appendChild(topTitle);

  top3.forEach(t=>{
    const cls = priorityClass(t.score);
    const div = document.createElement("div");
    div.className = `result-card ${cls}`;
    div.innerHTML = `
      <div class="result-title">
        <div><b>${t.title}</b><div style="font-size:12px;color:#666">${t.due_date}</div></div>
        <div class="score">${t.score}</div>
      </div>

      <div><small>Hours: ${t.estimated_hours} • Importance: ${t.importance} • Dependencies: ${t.dependencies.length}</small></div>
      <div><small>Details: ${t.explanation || ""}</small></div>
    `;
    out.appendChild(div);
  });
}

// ===================== DATABASE HISTORY =====================
async function loadHistory(){
  try{
    const res = await fetch(`${API_BASE}/list/`);
    const items = await res.json();
    const out = el("history");
    out.innerHTML = "";

    items.forEach(t=>{
      const div = document.createElement("div");
      div.className = "result-card";
      div.innerHTML = `
        <b>${t.title}</b> • ${t.due_date} • ${t.estimated_hours}h • imp ${t.importance}
        <button style="float:right" onclick="deleteTask(${t.id})">Delete</button>
      `;
      out.appendChild(div);
    });
  } catch(e){
    console.log("History load failed", e);
  }
}

async function deleteTask(id){
  await fetch(`${API_BASE}/delete/${id}/`,{ method:"DELETE" });
  loadHistory();
}

// Load DB history on page load:
loadHistory();
