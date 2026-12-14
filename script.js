class SimpleTemplateEngine {
    constructor(template_url) {
        this.template_url = template_url;
    }

    loadtemplate() {
        return new Promise((resolve) => {
            resolve();
        });
    }

    renderTemplate(divtag, data) {
        const tag = document.getElementById(divtag);
        let output = tag.innerHTML;

        output = output.replace(/{{#each (\w+)}}([\s\S]*?){{\/each}}/g, (match, arrayName, TemplateFragment) => {
            const ListOfThings = data[arrayName];
            if (!Array.isArray(ListOfThings)) {
                return '';
            }
            return ListOfThings.map(item => this.replaceVariableInFragment(TemplateFragment, item)).join('');
        });

        output = output.replace(/{{#if (\w+)}}([\s\S]*?){{else}}([\s\S]*?){{\/if}}/g, (match, condition, ifContent, elseContent) => {
            return data[condition] ? ifContent : elseContent;
        });

        output = output.replace(/{{#if (\w+)}}([\s\S]*?){{\/if}}/g, (match, condition, ifContent) => {
            return data[condition] ? ifContent : "";
        });

        output = output.replace(/{{(\w+)}}/g, (match, variable) => {
            return data[variable] || '[Missing Data]';
        });

        tag.innerHTML = output;
    }

    replaceVariableInFragment(TemplateFragment, data) {
        return TemplateFragment.replace(/{{(\w+)}}/g, (match, variable) => {
            return data[variable] || '[Missing Data]';
        });
    }
}

const tEngine = new SimpleTemplateEngine('timeline.html');

fetch("http://localhost:3000/timeline")
    .then(response => response.json())
    .then(jsonData => {
        const Data = {
            loaded: true,
            ...jsonData
        };
        console.log(Data);

        renderTemplate(Data);
    })
    .catch(error => {
        console.error("Error fetching the timeline data:", error);
    });

function renderTemplate(data) {
    const content = document.getElementById('content');
    const template = content.innerHTML;

    let output = template;
    output = output.replace(/{{(\w+)}}/g, (match, variable) => {
        return data[variable] || '[Missing Data]';
    });

    content.innerHTML = output;
}
