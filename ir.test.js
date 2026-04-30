const ir = require('./ir');

test('Renda mensal de 4000 deve ser isento', () => {
    expect(ir(4000)).toBe("isento");
});

test('Renda mensal de 5250 deve ter desconto de 75%', () => {
    expect(ir(5250)).toBe("Desconto de 75%");
});

test('Renda mensal de 5750 deve ter desconto de 50%', () => {
    expect(ir(5750)).toBe("Desconto de 50%");
});

test('Renda mensal de 6250 deve ter desconto de 25%', () => {
    expect(ir(6250)).toBe("Desconto de 25%");
});

test('Renda mensal de 7000 deve ter desconto de 10%', () => {
    expect(ir(7000)).toBe("Desconto de 10%");
});

test('Renda mensal de 8000 deve ter alíquota de 27.5%', () => {
    expect(ir(8000)).toBe("Alíquota de 27.5%");
});

test('Renda mensal de -100 deve ser inválida', () => {
    expect(ir(-100)).toBe("Renda inválida");
});