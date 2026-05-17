const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("tel");
const btn = document.getElementById("btn-add");
const tbody = document.getElementById("list_contact");
const indice_modifier = document.getElementById("indice");
const searchInput = document.getElementById("searchInput");
const pagination = document.getElementById("pagination");
let tab_contact = [];

btn.onclick = function () {
    if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {
        alert("tous les champs sont obligatoires")
    }
    else {
        let c = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: tel.value.trim()
        };
        if (indice_modifier.value == "") {

            tab_contact.push(c);
        }
        else {
            tab_contact[indice_modifier.value] = c;
            btn.innerText = "Ajouter";
            indice_modifier.value = "";
            btn.classList.remove("btn-warning");
            btn.classList.add("btn-success");
            
        }
        remplir_table();
        prenom.value = "";
        nom.value = "";
        tel.value = "";
    }
}
function remplir_table() {
    tbody.innerHTML = "";
    tab_contact.forEach((contact, indice) => {
        tbody.innerHTML += ` <tr>
                                    <td>${indice + 1}</td>
                                    <td>${contact.prenom}</td>
                                    <td>${contact.nom}</td>
                                    <td>${contact.tel}</td>
                                    <td>
                                        <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact('${indice}')">🖍️</button>
                                        <button class="btn btn-sm btn-outline-danger" onclick="supprimer_contact('${indice}')">❌</button>

                                    </td>
                                </tr>`;

    });
}
function supprimer_contact(position) {
    if (confirm("vous voulez vraiment supprimer ce contact ?")) {
        tab_contact.splice(position, 1);
        remplir_table();
    }

}
function modifier_contact(position) {
    indice_modifier.value = position;
    prenom.value = tab_contact[position].prenom;
    nom.value = tab_contact[position].nom;
    tel.value = tab_contact[position].tel;
    btn.innerText = "Mettre à jour";
    btn.classList.remove("btn-success");
    btn.classList.add("btn-warning");

} 
searchInput.addEventListener("input", function() {
    const searchTerm = this.value.toLowerCase();
    const filteredContacts = tab_contact.filter(contact =>
        contact.prenom.toLowerCase().includes(searchTerm) ||
        contact.nom.toLowerCase().includes(searchTerm) ||
        contact.tel.toLowerCase().includes(searchTerm)
    );
    remplir_table(filteredContacts);
});
let pageActuelle = 1;
const contactsParPage = 5;
function remplir_table(contacts = tab_contact) {
    let debut = (pageActuelle - 1) * contactsParPage;
    let fin = debut + contactsParPage;
    let contactPage = contacts.slice(debut, fin);
    tbody.innerHTML = "";
    contactPage.forEach((contact, indice) => {
        tbody.innerHTML += ` <tr>
                                    <td>${debut + indice + 1}</td>
                                    <td>${contact.prenom}</td>
                                    <td>${contact.nom}</td>
                                    <td>${contact.tel}</td>
                                    <td>
                                        <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact('${debut + indice}')">🖍️</button>
                                        <button class="btn btn-sm btn-outline-danger" onclick="supprimer_contact('${debut + indice}')">❌</button>
                                    </td>
                                </tr>`;
    });
    remplir_pagination(contacts.length);
}function remplir_pagination(totalContacts) {
    let totalPages = Math.ceil(totalContacts / contactsParPage);
    pagination.innerHTML = "";
    for (let i = 1; i <= totalPages; i++) {
        pagination.innerHTML += `<li class="page-item ${i === pageActuelle ? 'active' : ''}">
                                    <a class="page-link" href="#" onclick="changer_page(${i})">${i}</a>
                                </li>`;
    }
}
function changer_page(page) {
    pageActuelle = page;
    remplir_table();
}