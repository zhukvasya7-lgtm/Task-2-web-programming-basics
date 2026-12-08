async function getResponse() {
    try {
        let response = await fetch("about.json");
        let content = await response.json();

        document.title = content.programme.title;
        document.querySelector("#programme_title").textContent = content.programme.title;
        document.querySelector("#programme_description").textContent = content.programme.description;
        document.querySelector("#programme_details").textContent = content.programme.details;
        document.querySelector("#programme_url").innerHTML = `<a href="${content.programme.programme_url}" target="_blank"><br>${content.programme.programme_url}</a>`;

        document.querySelector("#node_for_insert").innerHTML = content.people
            .map(person => {
                // Проверяем, является ли человек руководителем или менеджером
                const isStaff = person.role.toLowerCase().includes("руководитель") ||
                                person.role.toLowerCase().includes("менеджер");

                return `
                    <li>
                        <img src="${person.photo}" alt="${person.alt}">
                        <h4>${person.role}</h4>
                        <p>${person.name}</p>
                        <a href="mailto:${person.email}">${person.email}</a>
                        ${!isStaff ? `<a href="${person.site_1_url}" target="_blank">Ссылка на контрольную 1</a>` : ""}
                        ${!isStaff ? `<a href="${person.site_2_url}" target="_blank">Ссылка на контрольную 2</a>` : ""}
                        ${person.site_3_url ? `<a href="${person.site_3_url}" target="_blank">Страница руководителя</a>` : ""}
                        ${person.site_4_url ? `<a href="${person.site_4_url}" target="_blank">Страница менеджера</a>` : ""}
                    </li>
                `;
            })
            .join("");
    } catch (err) {
        console.log('Ошибка', err);
    }
}

getResponse();