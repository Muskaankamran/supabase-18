var supabase = window.supabase.createClient('https://hwjdiitgtroryxbiwcqn.supabase.co', 'sb_publishable_8YptZjU9wlCuEiNzcEEv_w_kP7vazv4')
window.onload = async function() {
    const { data, error } = await supabase
.from('post app')
.select("*") 
console.log(data);
}
let cardbg = "";
let posts = [];

function renderPosts(data = posts) {
    const postsContainer = document.getElementById("posts");
    postsContainer.innerHTML = "";

    if (data.length === 0) {
        postsContainer.innerHTML = "<h5 class='m-3'>No Posts Found</h5>";
        return;
    }

    data.forEach(post => {
        postsContainer.innerHTML += `
        <div class="card m-2">
            <div class="card-body"
                 style="background-image:url('${post.img_url}')">
                <h5>${post.title}</h5>
                <p>${post.discription}</p>
            </div>

            <div class="text-end p-2">
                <button class="btn myedit"
                        onclick="editPost(${post.id})">
                    Edit
                </button>

                <button class="btn mydelete"
                        onclick="deletePost(${post.id})">
                    Delete
                </button>
            </div>
        </div>`;
    });
}

function post() {
    const title = document.getElementById("title").value.trim();
    const discription = document.getElementById("discription").value.trim();

    if (!title || !discription) {
        Swal.fire("Please enter title and description");
        return;
    }

    posts.unshift({
        id: Date.now(),
        title,
        discription,
        img_url: cardbg
    });

    renderPosts();

    document.getElementById("title").value = "";
    document.getElementById("discription").value = "";
}

function editPost(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    document.getElementById("title").value = post.title;
    document.getElementById("discription").value = post.discription;

    posts = posts.filter(p => p.id !== id);

    renderPosts();
}

function deletePost(id) {
    posts = posts.filter(p => p.id !== id);
    renderPosts();
}


function selectImg(src, event) {
    cardbg = src;

    document.querySelectorAll(".bgImg").forEach(img => {
        img.classList.remove("selectedImg");
    });

    event.target.classList.add("selectedImg");
}

window.post = post;
window.editPost = editPost;
window.deletePost = deletePost;

window.selectImg = selectImg;