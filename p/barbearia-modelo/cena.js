/* Página antiga guardada no navegador: pede a versão atual, uma única vez. */
if (!/[?&]atual=/.test(location.search)) location.replace(location.pathname + '?atual=' + Date.now() + location.hash);
