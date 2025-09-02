class Funcionario {
    #salario
    constructor(nome, salario){
        if(this.constructor === Funcionario) {
            throw new Error ("Classe Abstrata Funcionario não pode ser instanciada.")
        }
        this.nome = nome
        this.#salario = salario
    }

    get salario(){
        return this.#salario
    }

    setSalario(valor){
        if(valor > 0) {
            this.#salario = valor
        } else {
            throw new Error ("O salário deve ser maior que 0.")
        }
    }
    descreverFuncao(){
    throw new Error("O método descreverFuncao() deve ser implementado pela subclasse.")
    }
}

//Classe Especialidade
class Especialidade{
    constructor(nome){
        this.nome = nome
    }
}

//Classe Agenda

class Agenda{
    constructor(data, descricao, responsavel){
        this.data = data
        this.descricao = descricao
        this.responsavel = responsavel
    }
}

class Medico extends Funcionario{
    constructor(nome,salario){
    super(nome,salario)
    this.especialidades = []
    
    }
    descreverFuncao(){
        return `O médico ${this.nome} atende os pacientes em sua especialidade.`
    }

    adicionarEspecialidade(especialidade){
        this.especialidades.push(especialidade)
    }
}


class Secretaria extends Funcionario{
    constructor(nome, salario){
        super(nome, salario)
        this.agendas = []
    }

    descreverFuncao(){
        return `A secretaria ${this.nome} organiza os atendimentos da clinica.`
    }

    criarAgenda(data, descricao, responsavel){
        const agenda = new Agenda (data, descricao, responsavel)
        this.agendas.push(agenda)
    }
}

console.log("Teste de ABSTRAÇÃO")

try {
    const f = new Funcionario("TESTE", 200)
    f.descreverFuncao()
} catch (error) {
    console.log("Teste de abstração >", error.message)
}

console.log("-------- Teste de ENCAPSULAMENTO e Herança --------")

const medico = new Medico ("Dr. Tiago", 6000)
const secret = new Secretaria ("Fernanda", 2500)
console.log("O salário inicial do médico:", medico.salario)
medico.setSalario(8500) // Usando o Set
console.log("O salário do médico foi atualizado para: ", medico.salario)
console.log("O salário inicial da secretaria é: ", secret.salario)
secret.setSalario(3000)
console.log("O salário da Secretária foi atualizado para:  ", secret.salario)

console.log("--------Teste de POLIMORFISMO --------")
console.log(medico.descreverFuncao())
console.log(secret.descreverFuncao())

console.log("--------Teste de Agregação ------")
const esp1 = new Especialidade ("Oftamologista")
const esp2 = new Especialidade ("Ortopedista")
medico.adicionarEspecialidade(esp1)
medico.adicionarEspecialidade(esp2)
console.log(medico.especialidades)

console.log("-------Teste de Composição-------")
secret.criarAgenda("05-08-2022", "Consulta com oftamologista", "Dr.Tiago")
console.log(secret.agendas)