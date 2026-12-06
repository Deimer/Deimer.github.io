export function slugify(input?: string) {
    if (!input) return '';

    // make lower case and trim
    var slug = input.toLowerCase().trim();

    slug = slug.replace(/#/g, ' sharp').replace(/\+\+/g, ' plus plus');

    // remove accents from charaters
    slug = slug.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    // replace invalid chars with spaces
    slug = slug.replace(/[^a-z0-9\s-]/g, ' ').trim();

    // replace multiple spaces or hyphens with a single hyphen
    slug = slug.replace(/[\s-]+/g, '-');

    return slug;
}

export function splitRoleCompany(title: string): { role: string; company: string } {
    const separators = [' at ', ' en '];
    let index = -1;
    let length = 0;
    for (const separator of separators) {
        const position = title.lastIndexOf(separator);
        if (position > index) {
            index = position;
            length = separator.length;
        }
    }
    return index > 0 ? { role: title.slice(0, index), company: title.slice(index + length) } : { role: title, company: '' };
}
